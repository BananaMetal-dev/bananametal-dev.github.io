(() => {
  "use strict";

  const api = window.Mediabunny;

  function isSupported(format = "webm", hasAudio = false) {
    return Boolean(
      api?.Output &&
      (format === "mp4" ? api?.Mp4OutputFormat : api?.WebMOutputFormat) &&
      api?.BufferTarget &&
      api?.CanvasSource &&
      api?.AudioBufferSource &&
      window.VideoEncoder &&
      window.VideoFrame &&
      (!hasAudio || window.AudioEncoder)
    );
  }

  async function hardwareCodec(format, config) {
    // Keep VP9 where accelerated. Some GPUs only encode AV1 for WebM.
    const codecs = format === "mp4" ? ["avc"] : ["vp9", "av1"];
    for (const codec of codecs) {
      try {
        if (codec === "av1" && !document.createElement("video").canPlayType('video/webm; codecs="av01.0.08M.08"')) continue;
        if (await api.canEncodeVideo(codec, {...config, hardwareAcceleration:"prefer-hardware"})) return codec;
      } catch {
        // A browser can reject an unsupported configuration during probing.
      }
    }
    return null;
  }

  async function render(options) {
    const {width, height, fps, format = "webm", shouldCancel} = options;
    const bitrate = Math.round(Math.min(12_000_000, Math.max(2_000_000, width * height * fps * 0.08)));
    const codec = await hardwareCodec(format, {width, height, bitrate, framerate:fps});
    if (shouldCancel?.()) throw createAbortError();
    if (codec) {
      try {
        return await encode(options, {codec, bitrate, hardwareAcceleration:"prefer-hardware"});
      } catch (error) {
        if (shouldCancel?.() || error?.name === "AbortError") throw error;
        // A supported encoder can still be busy or lose its device mid-stream.
        options.onRetry?.();
      }
    }
    return encode(options, {codec:format === "mp4" ? "avc" : "vp9", bitrate});
  }

  async function encode({
    format = "webm",
    canvas,
    width,
    height,
    fps,
    duration,
    start = 0,
    audioFile = null,
    audioContext = null,
    measureGain = null,
    drawFrame,
    onProgress,
    shouldCancel = () => false
  }, videoConfig) {
    if (!isSupported(format, Boolean(audioFile))) {
      throw new Error("WebCodecs is not available.");
    }
    if (typeof drawFrame !== "function") {
      throw new Error("A frame renderer is required.");
    }
    let output = null;
    try {
      const decoder = audioFile && measureGain ? new OfflineAudioContext(2,1,48000) : audioContext;
      const audioBuffer = audioFile
        ? await decoder.decodeAudioData(await audioFile.arrayBuffer())
        : null;
      const gain = audioBuffer && measureGain ? await measureGain(audioBuffer,start,duration) : 1;
      if (shouldCancel()) throw createAbortError();
      const target = new api.BufferTarget();
      const isMp4 = format === "mp4";
      output = new api.Output({
        format: isMp4 ? new api.Mp4OutputFormat() : new api.WebMOutputFormat(),
        target
      });
      const videoSource = new api.CanvasSource(canvas, videoConfig);
      output.addVideoTrack(videoSource);

      let audioSource = null;
      if (audioBuffer) {
        audioSource = new api.AudioBufferSource({
          codec: isMp4 ? "aac" : "opus",
          bitrate: 128_000
        });
        output.addAudioTrack(audioSource);
      }

      await output.start();
      let stopped = false;
      const checkCanceled = () => {
        if (stopped || shouldCancel()) throw createAbortError();
      };
      async function encodeAudio() {
        if (!audioSource) return;
        checkCanceled();
        await audioSource.add(sliceAudio(audioBuffer, audioContext, start, duration, gain));
        audioSource.close();
      }
      async function encodeVideo() {
        const frameCount = Math.max(1, Math.ceil(duration * fps));
        const frameDuration = 1 / fps;
        let lastYield = performance.now(), lastProgress = -Infinity;
        for (let index = 0; index < frameCount; index++) {
          checkCanceled();
          const timestamp = index * frameDuration;
          await drawFrame(canvas, start + timestamp, audioBuffer);
          checkCanceled();
          // Respect encoder backpressure before reusing the canvas. No
          // playback clock or fixed frame batch limits offline throughput.
          await videoSource.add(timestamp, Math.min(frameDuration, duration - timestamp));
          const now = performance.now();
          if (now-lastProgress >= 100) {
            onProgress?.({ratio:(index+1)/frameCount, phase:"video", timestamp});
            lastProgress = now;
          }
          if (now-lastYield >= 40 && index+1 < frameCount) {
            await yieldToBrowser();
            lastYield = performance.now();
          }
        }
        videoSource.close();
      }
      try {
        await Promise.all([encodeAudio(), encodeVideo()]);
        checkCanceled();
      } finally {
        stopped = true;
      }
      await output.finalize();
      onProgress?.({ratio:1, phase:"video", timestamp:duration});
      if (!target.buffer) {
        throw new Error("WebM output buffer is empty.");
      }
      return {
        blob: new Blob([target.buffer], { type: isMp4 ? "video/mp4" : "video/webm" }),
        duration
      };
    } catch (error) {
      if (output && output.state !== "finalized" && output.state !== "canceled") {
        await output.cancel().catch(() => undefined);
      }
      throw error;
    }
  }

  function sliceAudio(source, audioContext, start, duration, gain) {
    const first = Math.round(start * source.sampleRate);
    const end = Math.min(source.length, Math.round((start+duration)*source.sampleRate));
    if (gain === 1 && first === 0 && end === source.length) return source;
    if (end <= first) throw new RangeError("Empty audio interval");
    const trimmed = audioContext.createBuffer(
      source.numberOfChannels,
      end-first,
      source.sampleRate
    );
    for (let channel = 0; channel < source.numberOfChannels; channel += 1) {
      trimmed.copyToChannel(source.getChannelData(channel).subarray(first, end), channel);
      if (gain !== 1) {
        const samples = trimmed.getChannelData(channel);
        for (let i=0;i<samples.length;i++) samples[i] *= gain;
      }
    }
    return trimmed;
  }

  function createAbortError() {
    const error = new Error("Render canceled.");
    error.name = "AbortError";
    return error;
  }

  function yieldToBrowser() {
    if (globalThis.scheduler?.yield) return globalThis.scheduler.yield();
    return new Promise((resolve) => window.setTimeout(resolve, 0));
  }

  window.BananaMetalWebCodecsRenderer = {
    isSupported,
    render
  };
})();
