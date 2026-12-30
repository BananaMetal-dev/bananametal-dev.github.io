(() => {
  "use strict";

  const languageApi = window.BananaMetalLanguage;
  let currentLanguage = languageApi?.getLanguage?.() === "en" ? "en" : "ja";
  const LOCALIZED = {
    pageTitle: { ja: "Banana Visualizer | Banana Metal", en: "Banana Visualizer | Banana Metal" },
    brandNote: {
      ja: "画像・音声・生成動画はサーバーへ送信しません。",
      en: "Images, audio and videos stay on your device.",
    },
    apps: { ja: "Apps", en: "Apps" },
    loadProject: { ja: "プロジェクト読込", en: "Load Project" },
    saveProject: { ja: "プロジェクト保存", en: "Save Project" },
    reset: { ja: "リセット", en: "Reset" },
    assets: { ja: "Assets", en: "Assets" },
    localOnly: { ja: "ローカル読み込みのみ", en: "Local files only" },
    stillImage: { ja: "画像・GIFアニメ", en: "Image / Animated GIF" },
    audioTrack: { ja: "音声トラック", en: "Audio Track" },
    watermarkIcon: { ja: "ウォーターマーク", en: "Watermark Icon" },
    file: { ja: "ファイル", en: "File" },
    folder: { ja: "フォルダ", en: "Folder" },
    project: { ja: "Project", en: "Project" },
    silentDuration: { ja: "無音尺", en: "Silent Duration" },
    fullAudioLength: { ja: "音声フル尺", en: "Full Audio Length" },
    durationSeconds: { ja: "秒数", en: "Duration Seconds" },
    rangeLabel: { ja: "書き出し範囲（秒）", en: "Export range (seconds)" },
    rangeExample: { ja: "開始秒-終了秒（例 30-60）", en: "Start-end (e.g. 30-60)" },
    rangeInvalid: { ja: "開始秒-終了秒の順で入力してください。例 30-60", en: "Enter start-end in ascending order, e.g. 30-60." },
    rangeTooLong: { ja: "終了秒は{limit}秒以内にしてください。", en: "End must be at or before {limit}s." },
    rangeLength: { ja: "書き出し時間 {seconds}秒", en: "Export duration {seconds}s" },
    canvas: { ja: "Canvas", en: "Canvas" },
    imageSize: { ja: "画像サイズ", en: "Image Size" },
    aspectRatio: { ja: "アスペクト比", en: "Aspect Ratio" },
    frameRate: { ja: "フレームレート", en: "Frame Rate" },
    backgroundFit: { ja: "背景フィット", en: "Background Fit" },
    crop: { ja: "クロップ", en: "Crop" },
    letterbox: { ja: "レターボックス", en: "Letterbox" },
    backgroundZoom: { ja: "背景ズーム", en: "Background Zoom" },
    preview: { ja: "Preview", en: "Preview" },
    seekPosition: { ja: "再生位置", en: "Playback position" },
    playPreview: { ja: "プレビュー再生", en: "Play Preview" },
    audioVolume: { ja: "音量", en: "Volume" },
    muteAudio: { ja: "ミュート", en: "Mute" },
    unmuteAudio: { ja: "ミュート解除", en: "Unmute" },
    render: { ja: "Render", en: "Render" },
    browserOnly: { ja: "Browser only", en: "Browser only" },
    visualizer: { ja: "Visualizer", en: "Visualizer" },
    dragHint: { ja: "プレビュー上でドラッグして移動", en: "Drag on the preview to move it." },
    response: { ja: "Response", en: "Response" },
    color: { ja: "Color", en: "Color" },
    barCount: { ja: "バー本数", en: "Bar Count" },
    size: { ja: "サイズ", en: "Size" },
    visualizerWidth: { ja: "横サイズ", en: "Width" },
    visualizerHeight: { ja: "縦サイズ", en: "Height" },
    watermark: { ja: "Watermark", en: "Watermark" },
    opacity: { ja: "透明度", en: "Opacity" },
    watermarkDragHint: { ja: "プレビュー上でドラッグして位置を変更", en: "Drag on the preview to move it." },
    export: { ja: "Export", en: "Export" },
    startRender: { ja: "webM書き出し", en: "Render WebM" },
    stop: { ja: "停止", en: "Stop" },
    mp4Convert: { ja: "MP4に変換", en: "Convert to MP4" },
    mp4Download: { ja: "MP4をダウンロード", en: "Download MP4" },
    download: { ja: "ダウンロード", en: "Download" },
    outputName: { ja: "出力名", en: "Output Name" },
    ready: { ja: "Ready", en: "Ready" },
    reactorAnalysis: { ja: "音声を解析中…", en: "Analyzing audio…" },
    reactorFallback: { ja: "音声を解析できないためリング波形で表示します。", en: "Analysis unavailable. Using Ring Waveform." },
    noOutput: { ja: "No output yet", en: "No output yet" },
    loaded: { ja: "読み込み済み", en: "Loaded" },
    notLoaded: { ja: "未読込み", en: "Not loaded" },
    mp4Converting: { ja: "MP4へ変換中", en: "Converting to MP4" },
    mp4Completed: { ja: "MP4変換が完了しました", en: "MP4 conversion completed" },
    mp4Unavailable: { ja: "このブラウザではMP4変換を利用できません。", en: "MP4 conversion is not available in this browser." },
    mp4Failed: { ja: "MP4変換に失敗しました。WebMは利用できます。", en: "MP4 conversion failed. The WebM output is still available." },
    supportedFileMissing: { ja: "対応する画像または音声が見つかりません。", en: "No supported image or audio files found." },
    watermarkImport: { ja: "画像を選択・ここにドロップ", en: "Choose image or drop here" },
    watermarkMissing: { ja: "PNG・JPEG・WebP画像を選択してください。", en: "Choose a PNG, JPEG or WebP image." },
    importing: { ja: "{name} を読み込み中", en: "Importing {name}" },
    imageImported: { ja: "画像を読み込みました", en: "Image imported" },
    gifUnsupported: { ja: "このブラウザはGIFアニメの読み込みに対応していません。", en: "This browser does not support animated GIF decoding." },
    gifInvalid: { ja: "GIFアニメのフレームを読み込めませんでした。", en: "The GIF frames could not be decoded." },
    audioImported: { ja: "音声トラックを読み込みました", en: "Audio track imported" },
    watermarkImported: { ja: "ウォーターマークを読み込みました", en: "Watermark icon imported" },
    imageRequired: { ja: "画像は必須です。", en: "An image is required." },
    mediaRequired: { ja: "画像または音声を読み込んでください。", en: "Load an image or audio file." },
    mediaRecorderUnavailable: { ja: "このブラウザでは MediaRecorder を利用できません。", en: "MediaRecorder is not available in this browser." },
    canvasCaptureUnavailable: { ja: "このブラウザではキャンバス録画を利用できません。", en: "Canvas capture is not available in this browser." },
    webCodecsFallback: { ja: "高速書き出しを利用できないため、通常方式へ切り替えます。", en: "Fast rendering is unavailable. Falling back to standard recording." },
    renderStopping: { ja: "書き出しを停止しています", en: "Stopping render" },
    renderCanceled: { ja: "書き出しをキャンセルしました", en: "Render canceled" },
    rendering: { ja: "Rendering", en: "Rendering" },
    renderProgress: { ja: "書き出し進捗 {percent}%", en: "Render progress {percent}%" },
    renderingMeta: { ja: "Browser rendering in progress", en: "Rendering in browser" },
    renderCompleted: { ja: "書き出しが完了しました", en: "Render completed" },
    projectExported: { ja: "プロジェクトJSONを書き出しました", en: "Project JSON exported" },
    projectLoaded: { ja: "プロジェクトを読み込みました。メディアファイルをローカルで再接続してください。", en: "Project loaded. Reattach media files locally." },
    projectReset: { ja: "プロジェクトを初期化しました", en: "Project reset" },
    large: { ja: "大", en: "Large" },
    medium: { ja: "中", en: "Medium" },
    small: { ja: "小", en: "Small" },
    image: { ja: "画像", en: "image" },
    audio: { ja: "音声", en: "audio" },
    watermarkKind: { ja: "ウォーターマーク", en: "watermark" },
  };

  function t(key, tokens = {}) {
    const template = LOCALIZED[key]?.[currentLanguage] ?? LOCALIZED[key]?.ja ?? key;
    return template.replace(/\{(\w+)\}/g, (_, token) => String(tokens[token] ?? ""));
  }

  const ACCEPTED_EXTENSIONS = {
    image: [".png", ".jpg", ".jpeg", ".webp", ".gif"],
    audio: [".mp3", ".wav", ".ogg", ".m4a"],
    watermark: [".png", ".jpg", ".jpeg", ".webp"]
  };
  const ANALYSER_MIN_DECIBELS = -90;
  const ANALYSER_MAX_DECIBELS = -12;
  const VISUALIZER_MIN_LEVEL = 0.02;
  const VISUALIZER_LOW_HZ = 32;
  const VISUALIZER_HIGH_HZ = 14000;
  const VISUALIZER_LOW_EXPONENT = 1.28;
  const VISUALIZER_HIGH_EXPONENT = 0.52;
  const VISUALIZER_INTERNAL_CEILING = 2.4;
  const VISUALIZER_ADAPTIVE_TARGET = 0.82;
  const VISUALIZER_ADAPTIVE_STEP = 0.9;
  const VISUALIZER_ADAPTIVE_MIN_GAIN = 0.1;
  const VISUALIZER_ADAPTIVE_WINDOW_RATIO = 0.045;
  const VISUALIZER_ADAPTIVE_SMOOTHING_PASSES = 2;
  const VISUALIZER_SOFT_LIMIT_KNEE = 0.6;
  const VISUALIZER_SOFT_LIMIT_CEILING = 0.84;

  const SIZE_PRESETS = [
    { id: "720", label: "720p", shortEdge: 720 },
    { id: "1080", label: "1080p", shortEdge: 1080 },
    { id: "2160", label: "4K", shortEdge: 2160 }
  ];

  const ASPECT_PRESETS = [
    { id: "16:9", label: "16:9", width: 16, height: 9 },
    { id: "9:16", label: "9:16", width: 9, height: 16 },
    { id: "1:1", label: "1:1", width: 1, height: 1 },
    { id: "4:5", label: "4:5", width: 4, height: 5 }
  ];

  const CATALOG = {
    entries: [
      {
        id: "none",
        kind: "visualizer_shape",
        label: { ja: "なし", en: "None" },
        defaults: {}
      },
      {
        id: "vertical_bars",
        kind: "visualizer_shape",
        label: { ja: "下部固定・縦バー", en: "Bottom Fixed Vertical Bars" },
        defaults: { barCount: 120, topLine: true }
      },
      {
        id: "line_spectrum",
        kind: "visualizer_shape",
        label: { ja: "折れ線スペクトラム", en: "Line Spectrum" },
        defaults: { barCount: 120, topLine: true }
      },
      {
        id: "radial_bars",
        kind: "visualizer_shape",
        label: { ja: "放射状バー", en: "Radial Bars" },
        defaults: { barCount: 128, topLine: false }
      },
      {
        id: "filled_spectrum",
        kind: "visualizer_shape",
        label: { ja: "塗りスペクトラム", en: "Filled Spectrum" },
        defaults: { barCount: 120, topLine: false }
      },
      {
        id: "led_bars",
        kind: "visualizer_shape",
        label: { ja: "LEDバー", en: "LED Bars" },
        defaults: { barCount: 96, topLine: false }
      },
      {
        id: "ring_waveform",
        kind: "visualizer_shape",
        label: { ja: "リング波形", en: "Ring Waveform" },
        defaults: { barCount: 160, topLine: false }
      },
      {
        id: "scrolling_spectrogram",
        kind: "visualizer_shape",
        label: { ja: "流れるスペクトログラム", en: "Scrolling Spectrogram" },
        defaults: { barCount: 96 }
      },
      {
        id: "metal_reactor",
        kind: "visualizer_shape",
        label: { ja: "メタルリアクター", en: "Metal Reactor" },
        defaults: { barCount: 160, topLine: false }
      },
      {
        id: "black_hole",
        kind: "visualizer_shape",
        label: { ja: "BH", en: "BH" },
        defaults: { barCount: 144, topLine: false }
      },
      {
        id: "white_hole",
        kind: "visualizer_shape",
        label: { ja: "WH", en: "WH" },
        defaults: { barCount: 108, topLine: false }
      },
      {
        id: "sol",
        kind: "visualizer_shape",
        label: { ja: "Sol", en: "Sol" },
        defaults: { barCount: 144, topLine: false }
      },
      {
        id: "pendulum",
        kind: "visualizer_shape",
        label: { ja: "多重円振り子", en: "Orbital Pendulums" },
        defaults: { barCount: 120, topLine: false }
      },
      {
        id: "wave_sieve",
        kind: "visualizer_shape",
        label: { ja: "波の篩（Wave Sieve Hybrid）", en: "Wave Sieve Hybrid" },
        defaults: { barCount: 48, topLine: false }
      },
      {
        id: "calabi_yau",
        kind: "visualizer_shape",
        label: { ja: "カラビ・ヤウ（Calabi–Yau）", en: "Calabi–Yau" },
        defaults: { barCount: 96, topLine: false }
      },
      {
        id:"yin_yang", kind:"visualizer_shape",
        label:{ja:"Yin Yang（陰陽）",en:"Yin Yang"},
        defaults:{barCount:96,topLine:false}
      },
      {
        id:"electron", kind:"visualizer_shape",
        label:{ja:"電子軌道（Orbital）",en:"Electron Orbitals"},
        defaults:{barCount:120,topLine:false}
      },
      {
        id: "low_end_emphasis",
        kind: "response_profile",
        label: { ja: "低域強調", en: "Low-End Emphasis" },
        defaults: {
          lowGain: 1.4,
          midGain: 1,
          highGain: 0.75,
          temporalSmoothing: 0.78,
          spatialSmoothing: 0.62
        }
      },
      {
        id: "white_ice_blue",
        kind: "color",
        label: { ja: "白＋アイスブルー", en: "White + Ice Blue" },
        defaults: { base: "#FFFFFF", accent: "#DDF6FF", peak: "#FFFFFF" }
      },
      {
        id: "monochrome",
        kind: "color",
        label: { ja: "モノクロ・無彩色", en: "Monochrome" },
        defaults: { base: "#BFC4C8", accent: "#F6F8F9", peak: "#FFFFFF" }
      }
    ]
  };

  const WORKSPACE_WIDTH_STORAGE_KEY = "banana-visualizer.workspace-widths";
  const AUDIO_SETTINGS_STORAGE_KEY = "banana-visualizer.audio-settings";
  const MIN_LEFT_PANEL_WIDTH = 260;
  const MAX_LEFT_PANEL_WIDTH = 520;
  const MIN_RIGHT_PANEL_WIDTH = 280;
  const MAX_RIGHT_PANEL_WIDTH = 520;
  const MIN_CENTER_WIDTH = 420;

  const els = {
    workspace: document.getElementById("workspace"),
    languageJaButton: document.getElementById("languageJaButton"),
    languageEnButton: document.getElementById("languageEnButton"),
    brandNote: document.getElementById("brandNote"),
    appsLink: document.getElementById("appsLink"),
    assetsHeading: document.getElementById("assetsHeading"),
    assetsHeadingNote: document.getElementById("assetsHeadingNote"),
    imageAssetLabel: document.getElementById("imageAssetLabel"),
    audioAssetLabel: document.getElementById("audioAssetLabel"),
    watermarkAssetLabel: document.getElementById("watermarkAssetLabel"),
    projectSummary: document.getElementById("projectSummary"),
    canvasSummary: document.getElementById("canvasSummary"),
    durationLabel: document.getElementById("durationLabel"),
    imageSizeLabel: document.getElementById("imageSizeLabel"),
    aspectRatioLabel: document.getElementById("aspectRatioLabel"),
    frameRateLabel: document.getElementById("frameRateLabel"),
    backgroundFitLabel: document.getElementById("backgroundFitLabel"),
    backgroundZoomLabel: document.getElementById("backgroundZoomLabel"),
    previewLabel: document.getElementById("previewLabel"),
    previewSeek: document.getElementById("previewSeek"),
    previewTime: document.getElementById("previewTime"),
    audioMuteButton: document.getElementById("audioMuteButton"),
    audioVolumeLabel: document.getElementById("audioVolumeLabel"),
    audioVolumeInput: document.getElementById("audioVolumeInput"),
    audioVolumeValue: document.getElementById("audioVolumeValue"),
    renderProgressOverlay: document.getElementById("renderProgressOverlay"),
    renderProgressPercent: document.getElementById("renderProgressPercent"),
    renderHeading: document.getElementById("renderHeading"),
    renderHeadingNote: document.getElementById("renderHeadingNote"),
    visualizerSummary: document.getElementById("visualizerSummary"),
    visualizerHint: document.getElementById("visualizerHint"),
    visualizerShapeLabel: document.getElementById("visualizerShapeLabel"),
    responseLabel: document.getElementById("responseLabel"),
    colorLabel: document.getElementById("colorLabel"),
    barCountLabel: document.getElementById("barCountLabel"),
    visualizerWidthLabel: document.getElementById("visualizerWidthLabel"),
    visualizerHeightLabel: document.getElementById("visualizerHeightLabel"),
    watermarkSummary: document.getElementById("watermarkSummary"),
    watermarkHint: document.getElementById("watermarkHint"),
    watermarkToggleLabel: document.getElementById("watermarkToggleLabel"),
    watermarkSizeLabel: document.getElementById("watermarkSizeLabel"),
    watermarkOpacityLabel: document.getElementById("watermarkOpacityLabel"),
    watermarkDragHint: document.getElementById("watermarkDragHint"),
    exportSummary: document.getElementById("exportSummary"),
    outputNameLabel: document.getElementById("outputNameLabel"),
    leftResizer: document.getElementById("leftResizer"),
    rightResizer: document.getElementById("rightResizer"),
    loadProjectButton: document.getElementById("loadProjectButton"),
    saveProjectButton: document.getElementById("saveProjectButton"),
    resetProjectButton: document.getElementById("resetProjectButton"),
    projectFileInput: document.getElementById("projectFileInput"),
    renderButton: document.getElementById("renderButton"),
    normalizeAudio: document.getElementById("normalizeAudio"),
    stopButton: document.getElementById("stopButton"),
    mp4Button: document.getElementById("mp4Button"),
    playButton: document.getElementById("playButton"),
    previewReadout: document.getElementById("previewReadout"),
    canvasReadout: document.getElementById("canvasReadout"),
    playbackText: document.getElementById("playbackText"),
    previewCanvas: document.getElementById("previewCanvas"),
    previewFrame: document.getElementById("previewFrame"),
    audioElement: document.getElementById("audioElement"),
    resultVideo: document.getElementById("resultVideo"),
    downloadLink: document.getElementById("downloadLink"),
    mp4DownloadLink: document.getElementById("mp4DownloadLink"),
    statusText: document.getElementById("statusText"),
    resultMeta: document.getElementById("resultMeta"),
    mp4ResultMeta: document.getElementById("mp4ResultMeta"),
    durationInput: document.getElementById("durationInput"),
    rangeLabel: document.getElementById("rangeLabel"),
    rangeEnabled: document.getElementById("rangeEnabled"),
    rangeInput: document.getElementById("rangeInput"),
    rangeHint: document.getElementById("rangeHint"),
    timelineSilentButton: document.getElementById("timelineSilentButton"),
    timelineAudioButton: document.getElementById("timelineAudioButton"),
    fitCropButton: document.getElementById("fitCropButton"),
    fitLetterboxButton: document.getElementById("fitLetterboxButton"),
    zoomInput: document.getElementById("zoomInput"),
    zoomValue: document.getElementById("zoomValue"),
    fpsSelect: document.getElementById("fpsSelect"),
    sizePresetButtons: document.getElementById("sizePresetButtons"),
    aspectPresetButtons: document.getElementById("aspectPresetButtons"),
    shapeSelect: document.getElementById("shapeSelect"),
    responseSelect: document.getElementById("responseSelect"),
    colorSelect: document.getElementById("colorSelect"),
    barCountInput: document.getElementById("barCountInput"),
    barCountValue: document.getElementById("barCountValue"),
    visualizerWidthInput: document.getElementById("visualizerWidthInput"),
    visualizerWidthValue: document.getElementById("visualizerWidthValue"),
    visualizerHeightInput: document.getElementById("visualizerHeightInput"),
    visualizerHeightValue: document.getElementById("visualizerHeightValue"),
    watermarkEnabledInput: document.getElementById("watermarkEnabledInput"),
    watermarkSizeSelect: document.getElementById("watermarkSizeSelect"),
    watermarkOpacityInput: document.getElementById("watermarkOpacityInput"),
    watermarkOpacityValue: document.getElementById("watermarkOpacityValue"),
    outputNameInput: document.getElementById("outputNameInput"),
    assetDrop: document.getElementById("assetDrop"),
    assetFileButton: document.getElementById("assetFileButton"),
    assetFolderButton: document.getElementById("assetFolderButton"),
    assetFileInput: document.getElementById("assetFileInput"),
    assetFolderInput: document.getElementById("assetFolderInput"),
    watermarkDrop: document.getElementById("watermarkDrop"),
    watermarkFileButton: document.getElementById("watermarkFileButton"),
    watermarkFileInput: document.getElementById("watermarkFileInput"),
    imageAssetState: document.getElementById("imageAssetState"),
    audioAssetState: document.getElementById("audioAssetState"),
    watermarkAssetState: document.getElementById("watermarkAssetState")
  };

  const state = {
    project: defaultProject(),
    leftPanelWidth: readStoredWidth(`${WORKSPACE_WIDTH_STORAGE_KEY}.left`, 340, MIN_LEFT_PANEL_WIDTH, MAX_LEFT_PANEL_WIDTH),
    rightPanelWidth: readStoredWidth(`${WORKSPACE_WIDTH_STORAGE_KEY}.right`, 340, MIN_RIGHT_PANEL_WIDTH, MAX_RIGHT_PANEL_WIDTH),
    resize: null,
    drag: null,
    assets: {
      image: null,
      audio: null,
      watermark: null
    },
    urls: {
      image: "",
      audio: "",
      watermark: "",
      output: "",
      mp4Output: ""
    },
    media: {
      image: null,
      audio: null,
      watermark: null
    },
    audioGraph: {
      context: null,
      analyser: null,
      source: null,
      outputGain: null,
      destination: null
    },
    audioSettings: readStoredAudioSettings(),
    animationFrame: 0,
    previewStartedAt: 0,
    previewElapsed: 0,
    previewDrawVersion: 0,
    renderFrame: 0,
    isPreviewing: false,
    isRendering: false,
    renderCanvas: null,
    renderMode: "",
    renderCancelRequested: false,
    renderAudioAnalysis: null,
    renderStartedAt: 0,
    renderDuration: 0,
    renderOffset: 0,
    renderElapsed: 0,
    outputDuration: 0,
    renderStopTimer: 0,
    recorder: null,
    recordedChunks: [],
    status: t("ready"),
    resultMeta: t("noOutput")
  };

  const spectrogramHistory = new WeakMap();
  const designPanel = document.getElementById("reactorDesign");
  const reactorStyles = [
    ["Ice", "#47dfff", "#ff9950", 100, 100, 100, 100, 3, 100],
    ["Ember", "#ff4226", "#ffcf45", 145, 170, 150, 155, 1, 65],
    ["Neon", "#ae5aff", "#ff459f", 180, 80, 125, 65, 5, -100],
    ["Jade", "#2de6ac", "#abfbff", 75, 35, 60, 0, 6, 35],
    ["Gold", "#ffb635", "#fff6c9", 50, 0, 85, 45, 0, 0]
  ];
  const designFields = [
    ["main", "波形", "Wave", "color"],
    ["accent", "火花・衝撃波", "Sparks & pulses", "color"],
    ["glow", "発光", "Glow", 200],
    ["sparks", "粒子の量", "Sparks", 200],
    ["bars", "バーの長さ", "Bar length", 200],
    ["pulse", "衝撃波の濃さ", "Shockwaves", 200],
    ["trails", "残像の本数", "Trails", 6],
    ["spin", "回転速度", "Rotation", 200, -200]
  ];
  const holeFields = [
    ...designFields,
    ["coreTransparency", "中心球の透過率", "Core transparency", 100],
    ["coreSize", "中心球の大きさ", "Core size", 200, 25]
  ];
  const blackHoleFields = [...holeFields, ["jet","ジェットの強さ","Jet intensity",200]];
  const solFields = [
    ...holeFields,
    ["planetPulse", "惑星の脈動", "Planet pulse", 200],
    ["planetFlash", "惑星の点滅", "Planet flash", 200],
    ["solarParticles", "太陽の粒子量", "Solar particles", 200],
    ["solarDistance", "太陽の粒子の飛距離", "Particle distance", 200]
  ];
  let designLanguage;
  const reactorShapes = [
    ["circle","円形","Circle"], ["bar","横バー","Horizontal bars"],
    ["heart","ハート","Heart"], ["square","四角","Square"], ["triangle","三角","Triangle"]
  ];

  const pendulumFields = [
    ["depth","振り子の段数","Links",6,1,3,""],
    ["spin","回転速度","Rotation",200,-200,100,"%"],
    ["pulse","音への反応","Response",200,0,100,"%"],
    ["trails","軌跡の長さ","Trail length",200,0,100,"%"],
    ["rings","円の濃さ","Orbit opacity",200,0,100,"%"],
    ["glow","発光（音に合わせて点滅）","Glow on attack",200,0,100,"%"],
    ...MetalReactor.voices.map(([id,ja,en,color]) => [id,ja,en,"color",0,color])
  ];

  function usesScore(id) {
    return ["metal_reactor","black_hole","white_hole","sol","pendulum","wave_sieve","calabi_yau","yin_yang","electron"].includes(id);
  }

  function designKey() {
    if (state.project.visualizer.shapeId === "pendulum") return "pendulum";
    if (state.project.visualizer.shapeId === "sol") return "sol";
    return state.project.visualizer.shapeId === "white_hole" ? "whiteHole" : "reactor";
  }

  function diskInclinationKey(visual) {
    if (visual.shapeId === "sol") return "solInclination";
    return visual.shapeId === "white_hole" ? "whiteHoleInclination" : "blackHoleInclination";
  }

  function diskInclination(visual) {
    const key = diskInclinationKey(visual);
    return {
      x: visual.parameters[key] ?? (visual.shapeId === "sol" ? 51 : visual.shapeId === "white_hole" ? 65 : 72),
      y: visual.parameters[key + "Y"] ?? 0
    };
  }

  const sieveFields = [
    ["math","割り算・約数","Division & divisors"],
    ["tree","素因数分解","Factor tree"],
    ["audio","音声解析","Audio analysis"],
    ["waves","波の伝播","Wave propagation"],
    ["dots","干渉点の発光","Interference glow"],
    ["scan","走査線","Scan line"],
    ["trail","残光","Afterglow"],
    ["flow","光の粒子","Particle flow"],
    ["peaks","合成ピーク","Composite peaks"],
    ["prime","素数の強調","Prime highlight"]
  ];

  function syncSieve(en, panelKey, settings = {}) {
    if (designLanguage !== panelKey) {
      designLanguage = panelKey;
      designPanel.innerHTML = `
        <div class="reactor-heading"><strong>Wave Sieve</strong>
          <button type="button" id="reactorReset">${en ? "Reset" : "初期化"}</button></div>
        <label class="field">${en ? "Display" : "表示スタイル"}
          <select id="sieveMode">
            <option value="fusion">Scientific + Cinematic</option>
            <option value="simple">${en ? "Simple" : "シンプル"}</option>
          </select>
        </label>
        <div id="sieveEffects">${sieveFields.map(([key,ja,english]) => {
          const name = en ? english : ja;
          return `<div class="sieve-effect">
            <label><input type="checkbox" data-sieve="${key}Enabled">${name}</label>
            <output for="sieve-${key}"></output>
            <input type="range" id="sieve-${key}" data-sieve="${key}" min="0" max="100"
              aria-label="${name} ${en ? "intensity" : "の強度"}">
          </div>`;
        }).join("")}</div>`;
    }
    const mode = designPanel.querySelector("#sieveMode");
    mode.value = settings.mode ?? "fusion";
    designPanel.querySelector("#sieveEffects").hidden = mode.value === "simple";
    for (const [key] of sieveFields) {
      const range = designPanel.querySelector("#sieve-" + key);
      const toggle = range.parentElement.querySelector("input[type=checkbox]");
      toggle.checked = settings[key+"Enabled"] !== false;
      range.disabled = !toggle.checked;
      range.value = settings[key] ?? 100;
      range.setAttribute("aria-valuetext", range.value+"%");
      range.parentElement.querySelector("output").value = range.value+"%";
    }
  }

  function cosmicShape(id) {
    return ["black_hole","white_hole","sol"].includes(id);
  }

  function colorsAtTime(visual, time, preview) {
    const settings = visual.parameters[designKey()];
    if (!cosmicShape(visual.shapeId) || !settings?.cycle || visual.colorId === "monochrome") return settings;
    const start = reactorStyles.findIndex(([,main,accent]) =>
      main === settings.main && accent === settings.accent);
    const step = Math.floor(time/(settings.cycleSeconds ?? 5));
    const index = (Math.max(0,start)+step)%reactorStyles.length;
    const [,main,accent] = reactorStyles[index];
    if (preview) {
      const buttons = designPanel.querySelectorAll("[data-style]");
      if (buttons[index]?.getAttribute("aria-pressed") !== "true") {
        buttons.forEach((button,i) => button.setAttribute("aria-pressed",String(i===index)));
        document.getElementById("reactor-main").value = main;
        document.getElementById("reactor-accent").value = accent;
      }
    }
    return {...settings,main,accent};
  }

  const calabiFields = [
    ["calabiAngle","投影角","Projection angle",180,38],
    ["calabiEdge","フチの波打ち","Edge waves",200,100],
    ["calabiRipple","面の波紋","Surface ripples",200,100],
    ["calabiGlow","発光の強さ","Glow",200,100],
    ["calabiParticles","粒子の量","Particle count",200,100],
    ["calabiDistance","粒子の飛距離","Travel distance",200,100],
    ["calabiSize","粒子の大きさ","Particle size",300,100]
  ];

  function syncDesign() {
    const visual = state.project.visualizer;
    const pendulum = visual.shapeId === "pendulum";
    els.barCountLabel.textContent = pendulum ? (currentLanguage === "ja" ? "軌跡の精細度" : "Trail resolution") : t("barCount");
    const whiteHole = visual.shapeId === "white_hole";
    const sol = visual.shapeId === "sol";
    const hole = cosmicShape(visual.shapeId);
    const fields = pendulum ? pendulumFields : sol ? solFields : whiteHole ? holeFields : hole ? blackHoleFields : designFields;
    const sieve = visual.shapeId === "wave_sieve";
    if (sieve) els.barCountLabel.textContent = currentLanguage === "ja" ? "整数の上限" : "Maximum integer";
    designPanel.hidden = !usesScore(visual.shapeId);
    els.colorSelect.querySelector('[value="white_ice_blue"]').textContent = designPanel.hidden
      ? entryLabel(getEntry("white_ice_blue")) : (currentLanguage === "ja" ? "カラー" : "Color");
    if (designPanel.hidden) return;
    const en = currentLanguage === "en";
    const panelKey = currentLanguage + visual.shapeId;
    if (Harmonics.fields[visual.shapeId]) {
      const yin = visual.shapeId==="yin_yang";
      els.barCountLabel.textContent = yin ? (en?"Hex density":"六角形の密度") : (en?"Point density":"点群の密度");
      Harmonics.panel(designPanel,visual,en,designLanguage!==panelKey);
      designLanguage=panelKey;
      return;
    }
    if (visual.shapeId === "calabi_yau") {
      els.barCountLabel.textContent = en ? "Mesh detail" : "網目の精細度";
      els.colorSelect.querySelector('[value="white_ice_blue"]').textContent = en ? "Prism" : "プリズム";
      if (designLanguage !== panelKey) {
        designLanguage = panelKey;
        designPanel.innerHTML = `<div class="reactor-heading"><strong>Calabi–Yau</strong>
          <button type="button" id="reactorReset">${en ? "Reset" : "初期化"}</button></div>` +
          calabiFields.map(([key,ja,label,max]) => `<label class="field"><span>${en ? label : ja}<output for="${key}"></output></span>
          <input id="${key}" type="range" min="0" max="${max}"></label>`).join("");
      }
      for (const [key,,,,initial] of calabiFields) {
        const input = designPanel.querySelector("#"+key);
        input.value = visual.parameters[key] ?? initial;
        designPanel.querySelector(`output[for="${key}"]`).value = input.value + (key==="calabiAngle" ? "°" : "%");
      }
      return;
    }
    if (sieve) return syncSieve(en, panelKey, visual.parameters.sieve);
    if (designLanguage !== panelKey) {
      designLanguage = panelKey;
      designPanel.innerHTML = `
        <div class="reactor-heading"><strong>${en ? "Reactor design" : "リアクターのデザイン"}</strong>
          <button type="button" id="reactorReset">${en ? "Reset" : "初期化"}</button></div>
        <label class="field">${en ? "Shape" : "形状"}
          <select id="reactorShape">${reactorShapes.map(([id,ja,english]) =>
            `<option value="${id}">${en ? english : ja}</option>`).join("")}</select>
        </label>
        <label class="field" id="inwardField">
          <span>${en ? "Inward extent" : "内側への広がり"}<output for="reactor-inward"></output></span>
          <input id="reactor-inward" type="range" min="0" max="100" step="1">
        </label>
        <div class="reactor-styles">${reactorStyles.map(([name, a, b], i) =>
          `<button type="button" data-style="${i}" style="--wave:${a};--spark:${b}">${name}</button>`).join("")}</div>
        <div class="reactor-colors"></div>`;
      const labels = sol ? {
        sparks: ["星雲の粒子量","Nebula particles"],
        main: ["星雲","Nebula"], accent: ["太陽","Sun"], bars: ["惑星の大きさ","Planet size"],
        pulse: ["太陽の脈動","Solar pulse"], trails: ["軌跡の長さ","Orbit trails"]
      } : whiteHole ? {
        main: ["円盤・バー","Disk & bars"], accent: ["火花","Sparks"],
        pulse: ["放出の強さ","Ejection strength"], trails: ["光の軌道","Light trails"]
      } : {
        main: ["円盤","Disk"], accent: ["光の輪","Light ring"], bars: ["格子のねじれ","Grid twist"],
        pulse: ["低音の脈動","Bass pulse"], trails: ["光の軌道","Light trails"]
      };
      if (hole) {
        designPanel.querySelector("strong").textContent = en ? "Black hole design" : "ブラックホールのデザイン";
        if (whiteHole) designPanel.querySelector("strong").textContent = en ? "White hole design" : "ホワイトホールのデザイン";
        if (sol) designPanel.querySelector("strong").textContent = en ? "Sol design" : "Solのデザイン";
        designPanel.querySelector("#reactorShape").parentElement.style.display = "none";
        let anchor = designPanel.querySelector(".reactor-colors");
        anchor.insertAdjacentHTML("beforebegin", `
          <div class="color-cycle">
            <label><input id="cycleColors" type="checkbox" role="switch">
              ${en ? "Auto colors" : "色の自動切替"}</label>
            <label><input id="cycleSeconds" type="number" min="1" max="600" step="1"
              aria-label="${en ? "Color interval in seconds" : "色の切替間隔（秒）"}">${en ? "sec" : "秒"}</label>
          </div>`);
        for (const axis of ["X", "Y"]) {
          const inclination = document.createElement("label");
          inclination.className = "field";
          inclination.innerHTML = `<span>${en ? `Disk tilt (${axis})` : `降着円盤の傾き（${axis}軸）`}<output for="diskInclination${axis}"></output></span>
            <input id="diskInclination${axis}" type="range" min="0" max="180" step="1">`;
          anchor.after(inclination);
          anchor = inclination;
        }
      }
      if (pendulum) {
        designPanel.querySelector("strong").textContent = en ? "Pendulums" : "多重円振り子";
        designPanel.querySelector("#reactorShape").parentElement.style.display = "none";
        designPanel.querySelector(".reactor-styles").remove();
      }
      for (const [key, ja, english, max, min=0] of fields) {
        const label = document.createElement("label");
        label.className = "field";
        const color = max === "color";
        const title = hole && labels[key] ? labels[key][Number(en)] : en ? english : ja;
        label.innerHTML = `<span>${title}<output for="reactor-${key}"></output></span>
          <input id="reactor-${key}" data-key="${key}" ${color ? 'type="color"' : `type="range" min="${min}" max="${max}"`}>`;
        (color ? designPanel.querySelector(".reactor-colors") : designPanel).append(label);
      }
      if (pendulum) {
        const caption = document.createElement("small");
        caption.textContent = en ? "Inner to outer · estimated by frequency" : "内周から外周へ（周波数帯で推定）";
        designPanel.append(caption, designPanel.querySelector(".reactor-colors"));
      }
    }
    const settings = visual.parameters[designKey()] || {};
    document.getElementById("reactorShape").value = visual.parameters.reactorShape || "circle";
    const inward = document.getElementById("reactor-inward");
    inward.parentElement.style.display = pendulum || hole || visual.parameters.reactorShape === "bar" ? "none" : "";
    inward.value = visual.parameters.reactorInward ?? 0;
    inward.parentElement.querySelector("output").value = inward.value + "%";
    if (hole) {
      const cycle = document.getElementById("cycleColors");
      const seconds = document.getElementById("cycleSeconds");
      cycle.checked = settings.cycle === true && visual.colorId !== "monochrome";
      seconds.value = settings.cycleSeconds ?? 5;
      seconds.disabled = !cycle.checked;
      const angles = diskInclination(visual);
      for (const axis of ["X", "Y"]) {
        const input = document.getElementById("diskInclination" + axis);
        input.value = angles[axis.toLowerCase()];
        input.parentElement.querySelector("output").value = input.value + "°";
      }
    }
    const values = fields.map(([key,,,max], i) => {
      const input = document.getElementById("reactor-" + key);
      input.value = settings[key] ?? (pendulum ? fields[i][5] : key === "coreTransparency" ? 92 : reactorStyles[0][i+1] ?? 100);
      const color = max === "color";
      input.disabled = color && (visual.colorId === "monochrome" || (hole && settings.cycle === true));
      if (!color) input.parentElement.querySelector("output").value = input.value + (pendulum ? fields[i][6] : key === "trails" ? "" : "%");
      return color ? input.value : input.valueAsNumber;
    });
    designPanel.querySelectorAll("[data-style]").forEach((button, i) =>
      button.setAttribute("aria-pressed", String(designFields.every((_,j) => values[j] === reactorStyles[i][j+1]))));
  }

  designPanel.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    const current=state.project.visualizer;
    if (Harmonics.fields[current.shapeId]) {
      delete current.parameters[current.shapeId];
      current.colorId=els.colorSelect.value="white_ice_blue";
      syncDesign();
      drawPreview();
      return;
    }
    if (state.project.visualizer.shapeId === "calabi_yau") {
      for (const [key] of calabiFields) delete state.project.visualizer.parameters[key];
      syncDesign();
      drawPreview();
      return;
    }
    if (state.project.visualizer.shapeId === "wave_sieve") {
      delete state.project.visualizer.parameters.sieve;
      syncDesign();
      drawPreview();
      return;
    }
    const style = reactorStyles[Number(button.dataset.style || 0)];
    const visual = state.project.visualizer;
    if (visual.shapeId === "pendulum") {
      delete visual.parameters.pendulum;
      syncDesign();
      drawPreview();
      return;
    }
    if (button.id === "reactorReset" && visual.shapeId === "metal_reactor") {
      visual.parameters.reactorShape = "circle";
      visual.parameters.reactorInward = 0;
    }
    if (button.id === "reactorReset" && visual.shapeId !== "metal_reactor") {
      const key = diskInclinationKey(visual);
      delete visual.parameters[key];
      delete visual.parameters[key + "Y"];
    }
    const settings = button.id === "reactorReset" ? {} : visual.parameters[designKey()] ?? {};
    const colorOnly = cosmicShape(visual.shapeId) && settings.cycle;
    designFields.forEach(([key,,,type], i) => {
      if (!colorOnly || type === "color") settings[key] = style[i+1];
    });
    visual.parameters[designKey()] = settings;
    visual.colorId = els.colorSelect.value = "white_ice_blue";
    syncDesign();
    drawPreview();
  });
  designPanel.addEventListener("change", ({target}) => {
    if (target.id !== "cycleSeconds" && target.id !== "cycleColors") return;
    const visual = state.project.visualizer;
    const settings = visual.parameters[designKey()] ??= {};
    if (target.id === "cycleColors") {
      settings.cycle = target.checked;
      if (settings.cycle) visual.colorId = els.colorSelect.value = "white_ice_blue";
    } else if (Number.isFinite(target.valueAsNumber)) {
      settings.cycleSeconds = clamp(Math.round(target.valueAsNumber),1,600);
    }
    syncDesign();
    drawPreview();
  });
  designPanel.addEventListener("input", ({target}) => {
    if (target.dataset.effect) {
      const visual=state.project.visualizer;
      const settings=visual.parameters[visual.shapeId] ??= {};
      settings[target.dataset.effect]=target.type==="checkbox" ? target.checked : Number(target.value);
      syncDesign();
      drawPreview();
      return;
    }
    if (calabiFields.some(([key]) => key === target.id)) {
      state.project.visualizer.parameters[target.id] = target.valueAsNumber;
      syncDesign();
      drawPreview();
      return;
    }
    if (target.id === "sieveMode" || target.dataset.sieve) {
      const settings = state.project.visualizer.parameters.sieve ??= {};
      if (target.id === "sieveMode") settings.mode = target.value;
      else settings[target.dataset.sieve] = target.type === "checkbox" ? target.checked : target.valueAsNumber;
      syncDesign();
      drawPreview();
      return;
    }
    if (target.id === "diskInclinationX" || target.id === "diskInclinationY") {
      const visual = state.project.visualizer;
      const key = diskInclinationKey(visual);
      visual.parameters[target.id.endsWith("Y") ? key + "Y" : key] = target.valueAsNumber;
      target.parentElement.querySelector("output").value = target.value + "°";
      drawPreview();
      return;
    }
    if (target.id === "reactorShape" || target.id === "reactor-inward") {
      const parameters = state.project.visualizer.parameters;
      if (target.id === "reactorShape") parameters.reactorShape = target.value;
      else parameters.reactorInward = target.valueAsNumber;
      syncDesign();
      drawPreview();
      return;
    }
    if (!target.dataset.key) return;
    const settings = state.project.visualizer.parameters[designKey()] ??= {};
    settings[target.dataset.key] = target.type === "color" ? target.value : target.valueAsNumber;
    syncDesign();
    drawPreview();
  });

  init();

  function init() {
    bindThemes();
    bindLanguageToggle();
    buildPresetButtons();
    buildCatalogSelects();
    bindTopbar();
    bindAssets();
    bindProjectMenu();
    bindInspector();
    bindPreview();
    bindAudioControls();
    bindWorkspaceResize();
    els.audioElement.addEventListener("ended", handleAudioEnded);
    window.addEventListener("resize", drawPreview);
    applyWorkspaceWidths();
    syncFormFromState();
    applyStaticTexts();
    applyAudioSettings();
    renderStaticState();
    drawPreview();
  }

  function bindThemes() {
    const key = "banana.visualizer.theme";
    const trigger = document.getElementById("themeButton");
    const picker = document.getElementById("themePicker");
    const options = Array.from(picker.querySelectorAll("[data-skin]"));
    for (const button of options) button.dataset.ja = button.textContent;
    function apply(name) {
      const selected = options.find(button => button.dataset.skin === name) || options[0];
      document.documentElement.dataset.theme = selected.dataset.skin;
      document.documentElement.toggleAttribute("data-illustrated", !!selected.dataset.en);
      for (const button of options) button.setAttribute("aria-pressed", String(button === selected));
    }
    let saved;
    try { saved = localStorage.getItem(key); } catch { /* Storage may be blocked. */ }
    apply(saved);
    for (const button of options) button.addEventListener("click", () => {
      apply(button.dataset.skin);
      try { localStorage.setItem(key, button.dataset.skin); } catch { /* Session only. */ }
      picker.hidePopover();
      trigger.focus({preventScroll:true});
    });
    function positionPicker() {
      if (!picker.matches(":popover-open")) return;
      const rect = trigger.getBoundingClientRect();
      picker.style.left = Math.max(10, Math.min(rect.left, innerWidth-picker.offsetWidth-16)) + "px";
      picker.style.top = Math.max(10, Math.min(rect.bottom+8, innerHeight-picker.offsetHeight-12)) + "px";
    }
    picker.addEventListener("toggle", event => {
      if (event.newState !== "open") return;
      positionPicker();
      picker.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
    });
    window.addEventListener("resize", positionPicker);
  }

  function bindLanguageToggle() {
    els.languageJaButton.addEventListener("click", () => setLanguage("ja"));
    els.languageEnButton.addEventListener("click", () => setLanguage("en"));
    languageApi?.subscribe?.((language) => {
      currentLanguage = language === "en" ? "en" : "ja";
      applyStaticTexts();
      buildCatalogSelects();
      syncFormFromState();
      updateAssetStates();
      drawPreview();
    });
    setLanguage(currentLanguage);
  }

  function setLanguage(language) {
    currentLanguage = language === "en" ? "en" : "ja";
    languageApi?.setLanguage?.(currentLanguage);
    applyStaticTexts();
  }

  function entryLabel(entry) {
    if (typeof entry.label === "string") return entry.label;
    return entry.label[currentLanguage] || entry.label.ja;
  }

  function applyStaticTexts() {
    for (const button of document.querySelectorAll("#themePicker [data-en]")) {
      button.textContent = button.dataset[currentLanguage];
    }
    document.querySelector("#themeButton span").textContent = currentLanguage === "en" ? "Themes" : "着せ替え";
    document.getElementById("themeTitle").textContent = currentLanguage === "en" ? "Interface theme" : "画面テーマ";
    document.title = t("pageTitle");
    els.brandNote.textContent = t("brandNote");
    for (const [button, key] of [[els.appsLink,"apps"],[els.loadProjectButton,"loadProject"],
      [els.saveProjectButton,"saveProject"],[els.resetProjectButton,"reset"]]) {
      button.querySelector("span").textContent = t(key);
    }
    els.assetsHeading.textContent = t("assets");
    els.assetsHeadingNote.textContent = t("localOnly");
    els.imageAssetLabel.textContent = t("stillImage");
    els.audioAssetLabel.textContent = t("audioTrack");
    els.watermarkAssetLabel.textContent = t("watermarkIcon");
    els.assetFileButton.textContent = t("file");
    els.assetFolderButton.textContent = t("folder");
    els.watermarkFileButton.textContent = t("watermarkImport");
    els.projectSummary.textContent = t("project");
    els.timelineSilentButton.textContent = t("silentDuration");
    els.timelineAudioButton.textContent = t("fullAudioLength");
    els.durationLabel.textContent = t("durationSeconds");
    els.rangeLabel.textContent = t("rangeLabel");
    els.rangeInput.placeholder = t("rangeExample");
    updateRangeControls();
    els.canvasSummary.textContent = t("canvas");
    els.imageSizeLabel.textContent = t("imageSize");
    els.aspectRatioLabel.textContent = t("aspectRatio");
    els.frameRateLabel.textContent = t("frameRate");
    els.backgroundFitLabel.textContent = t("backgroundFit");
    els.fitCropButton.textContent = t("crop");
    els.fitLetterboxButton.textContent = t("letterbox");
    els.backgroundZoomLabel.textContent = t("backgroundZoom");
    els.previewLabel.textContent = t("preview");
    els.previewSeek.setAttribute("aria-label", t("seekPosition"));
    els.playButton.textContent = t(state.isPreviewing || state.isRendering ? "stop" : "playPreview");
    els.audioVolumeLabel.textContent = t("audioVolume");
    syncAudioControls();
    els.renderHeading.textContent = t("render");
    els.renderHeadingNote.textContent = t("browserOnly");
    els.visualizerSummary.textContent = t("visualizer");
    els.visualizerHint.textContent = t("dragHint");
    els.visualizerShapeLabel.textContent = t("visualizer");
    els.responseLabel.textContent = t("response");
    els.colorLabel.textContent = t("color");
    els.visualizerWidthLabel.textContent = t("visualizerWidth");
    els.visualizerHeightLabel.textContent = t("visualizerHeight");
    els.watermarkSummary.textContent = t("watermark");
    els.watermarkHint.textContent = t("dragHint");
    els.watermarkToggleLabel.textContent = t("watermark");
    els.watermarkSizeLabel.textContent = t("size");
    els.watermarkOpacityLabel.textContent = t("opacity");
    els.watermarkDragHint.textContent = t("watermarkDragHint");
    els.exportSummary.textContent = t("export");
    els.renderButton.textContent = t("startRender");
    document.getElementById("normalizeLabel").textContent = currentLanguage === "ja"
      ? "YouTube向け音量調整" : "YouTube loudness";
    els.stopButton.textContent = t("stop");
    els.mp4Button.textContent = t("mp4Convert");
    els.downloadLink.textContent = t("download");
    els.mp4DownloadLink.textContent = t("mp4Download");
    setWebmDownloadState(Boolean(state.urls.output));
    setMp4DownloadState(Boolean(state.urls.mp4Output));
    els.outputNameLabel.textContent = t("outputName");
    els.languageJaButton.classList.toggle("is-active", currentLanguage === "ja");
    els.languageEnButton.classList.toggle("is-active", currentLanguage === "en");
    Array.from(els.watermarkSizeSelect.options).forEach((option) => {
      option.textContent = t(option.value);
    });
    if (!state.status || state.status === "Ready" || state.status === LOCALIZED.ready.ja) {
      state.status = t("ready");
    }
    if (!state.resultMeta || state.resultMeta === "No output yet" || state.resultMeta === LOCALIZED.noOutput.ja) {
      state.resultMeta = t("noOutput");
    }
    renderStaticState();
  }

  function defaultProject() {
    return {
      schemaVersion: 1,
      projectId: crypto.randomUUID(),
      name: "Banana Visualizer Project",
      assets: {},
      timeline: {
        mode: "audio_full_length",
        durationSeconds: 10,
        rangeEnabled: false,
        range: ""
      },
      layout: {
        width: 720,
        height: 720,
        fps: 60,
        fitMode: "letterbox"
      },
      imageTransform: {
        zoom: 1,
        offsetX: 0,
        offsetY: 0
      },
      visualizer: {
        shapeId: newestShapesFirst()[0]?.id ?? "none",
        responseProfileId: "low_end_emphasis",
        colorId: "white_ice_blue",
        parameters: {
          barCount: newestShapesFirst()[0]?.defaults.barCount ?? 120,
          visualizerWidth: 55,
          visualizerHeight: 55,
          visualizerOffsetX: 0,
          visualizerOffsetY: 0
        }
      },
      watermark: {
        enabled: false,
        size: "medium",
        positionX: 0.84,
        positionY: 0.84,
        opacity: 30
      },
      export: {
        normalizeAudio: true,
        outputName: "banana-visualizer-output.webm"
      }
    };
  }

  function buildPresetButtons() {
    els.sizePresetButtons.innerHTML = "";
    SIZE_PRESETS.forEach((preset) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.id = preset.id;
      button.textContent = preset.label;
      button.addEventListener("click", () => setCanvasPreset(selectedAspectId(), preset.id));
      els.sizePresetButtons.appendChild(button);
    });

    els.aspectPresetButtons.innerHTML = "";
    ASPECT_PRESETS.forEach((preset) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.id = preset.id;
      button.textContent = preset.label;
      button.addEventListener("click", () => setCanvasPreset(preset.id, selectedSizeId()));
      els.aspectPresetButtons.appendChild(button);
    });
  }

  function buildCatalogSelects() {
    const shapes = entriesByKind("visualizer_shape");
    populateSelect(els.shapeSelect, [
      ...shapes.filter(shape => shape.id === "none"),
      ...newestShapesFirst()
    ]);
    populateSelect(els.responseSelect, entriesByKind("response_profile"));
    populateSelect(els.colorSelect, entriesByKind("color"));
  }

  function populateSelect(select, entries) {
    const selectedValue = select.value;
    select.innerHTML = "";
    entries.forEach((entry) => {
      const option = document.createElement("option");
      option.value = entry.id;
      option.textContent = entryLabel(entry);
      select.appendChild(option);
    });
    if (selectedValue) select.value = selectedValue;
  }

  function bindTopbar() {
    els.loadProjectButton.addEventListener("click", () => els.projectFileInput.click());
    els.projectFileInput.addEventListener("change", loadProjectFromFile);
    els.saveProjectButton.addEventListener("click", saveProjectToFile);
    els.resetProjectButton.addEventListener("click", resetProject);
    els.renderButton.addEventListener("click", renderProject);
    els.normalizeAudio.addEventListener("change", () => {
      state.project.export.normalizeAudio = els.normalizeAudio.checked;
    });
    els.stopButton.addEventListener("click", stopRender);
    els.mp4Button.addEventListener("click", convertToMp4);
    els.playButton.addEventListener("click", togglePreview);
  }

  function bindAssets() {
    els.assetFileButton.addEventListener("click", () => els.assetFileInput.click());
    els.assetFolderButton.addEventListener("click", () => els.assetFolderInput.click());
    els.watermarkFileButton.addEventListener("click", () => els.watermarkFileInput.click());
    for (const input of [els.assetFileInput, els.assetFolderInput, els.watermarkFileInput]) {
      input.addEventListener("change", () => {
        importAssets(Array.from(input.files), input === els.watermarkFileInput).catch(error => setStatus(error.message));
        input.value = "";
      });
    }
    bindDropZone(els.assetDrop);
    bindDropZone(els.watermarkDrop);
    window.addEventListener("paste", onWindowPaste);
  }

  function bindDropZone(zone) {
    zone.addEventListener("dragenter", (event) => {
      event.preventDefault();
      zone.classList.add("is-drag-over");
    });
    zone.addEventListener("dragover", (event) => {
      event.preventDefault();
      zone.classList.add("is-drag-over");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("is-drag-over"));
    zone.addEventListener("drop", async (event) => {
      event.preventDefault();
      zone.classList.remove("is-drag-over");
      try {
        await importAssets(await filesFromDrop(event), zone === els.watermarkDrop);
      } catch (error) {
        setStatus(error.message);
      }
    });
  }

  function bindProjectMenu() {
    els.rangeEnabled.addEventListener("change", () => {
      state.project.timeline.rangeEnabled = els.rangeEnabled.checked;
      updateRangeControls();
    });
    els.rangeInput.addEventListener("input", () => {
      state.project.timeline.range = els.rangeInput.value;
      updateRangeControls();
    });
    els.durationInput.addEventListener("input", () => {
      state.project.timeline.durationSeconds = clamp(Number(els.durationInput.value) || 10, 0.3, 3600);
      updateStatusReadouts();
    });
    els.timelineSilentButton.addEventListener("click", () => {
      state.project.timeline.mode = "silent";
      syncFormFromState();
      updateStatusReadouts();
    });
    els.timelineAudioButton.addEventListener("click", () => {
      state.project.timeline.mode = "audio_full_length";
      syncFormFromState();
      updateStatusReadouts();
    });
    els.fpsSelect.addEventListener("change", () => {
      state.project.layout.fps = Number(els.fpsSelect.value);
      updateStatusReadouts();
    });
    els.fitCropButton.addEventListener("click", () => {
      state.project.layout.fitMode = "crop";
      syncFormFromState();
      drawPreview();
    });
    els.fitLetterboxButton.addEventListener("click", () => {
      state.project.layout.fitMode = "letterbox";
      syncFormFromState();
      drawPreview();
    });
    els.zoomInput.addEventListener("input", () => {
      state.project.imageTransform.zoom = clamp(Number(els.zoomInput.value), 0.3, 3);
      syncFormFromState();
      drawPreview();
    });
  }

  function bindInspector() {
    els.shapeSelect.addEventListener("change", () => {
      state.project.visualizer.shapeId = els.shapeSelect.value;
      const entry = getEntry(state.project.visualizer.shapeId);
      if (entry) {
        state.project.visualizer.parameters.barCount = entry.defaults.barCount || state.project.visualizer.parameters.barCount;
      }
      syncFormFromState();
      drawPreview();
    });
    els.responseSelect.addEventListener("change", () => {
      state.project.visualizer.responseProfileId = els.responseSelect.value;
      drawPreview();
    });
    els.colorSelect.addEventListener("change", () => {
      state.project.visualizer.colorId = els.colorSelect.value;
      syncDesign();
      drawPreview();
    });
    els.barCountInput.addEventListener("input", () => {
      state.project.visualizer.parameters.barCount = clamp(Number(els.barCountInput.value), 24, 256);
      syncFormFromState();
      drawPreview();
    });
    for (const axis of ["Width", "Height"]) {
      els[`visualizer${axis}Input`].addEventListener("input", (event) => {
        const value = Number(event.currentTarget.value);
        state.project.visualizer.parameters[`visualizer${axis}`] = value;
        els[`visualizer${axis}Value`].textContent = `${value}%`;
        drawPreview();
      });
    }
    els.watermarkEnabledInput.addEventListener("change", () => {
      state.project.watermark.enabled = els.watermarkEnabledInput.checked;
      drawPreview();
    });
    els.watermarkSizeSelect.addEventListener("change", () => {
      state.project.watermark.size = els.watermarkSizeSelect.value;
      drawPreview();
    });
    els.watermarkOpacityInput.addEventListener("input", () => {
      state.project.watermark.opacity = clamp(Number(els.watermarkOpacityInput.value), 0, 100);
      syncFormFromState();
      drawPreview();
    });
    els.outputNameInput.addEventListener("input", () => {
      state.project.export.outputName = sanitizeOutputName(els.outputNameInput.value);
      updateDownloadName();
    });
  }

  function bindPreview() {
    els.previewSeek.addEventListener("input", () => {
      if (state.isRendering) return;
      const seconds = els.previewSeek.valueAsNumber;
      if (state.assets.audio) {
        els.audioElement.currentTime = seconds;
      } else {
        state.previewElapsed = seconds;
        state.previewStartedAt = performance.now() - seconds * 1000;
      }
      updatePlaybackText();
      drawPreview();
    });
    els.audioElement.addEventListener("loadedmetadata", updatePlaybackText);
    els.audioElement.addEventListener("loadedmetadata", () => updateRangeControls());
    els.audioElement.addEventListener("seeked", () => {
      if (state.isRendering) return;
      updatePlaybackText();
      drawPreview();
    });
    const canvas = els.previewCanvas;
    canvas.addEventListener("pointerdown", onCanvasPointerDown);
    canvas.addEventListener("pointermove", onCanvasPointerMove);
    canvas.addEventListener("pointerup", onCanvasPointerUp);
    canvas.addEventListener("pointercancel", onCanvasPointerUp);
    canvas.addEventListener("keydown", onCanvasKeyDown);
  }

  function bindAudioControls() {
    els.audioMuteButton.addEventListener("click", toggleAudioMute);
    els.audioVolumeInput.addEventListener("input", () => {
      state.audioSettings.volume = clamp(Number(els.audioVolumeInput.value) / 100, 0, 1);
      applyAudioSettings();
      persistAudioSettings();
    });
  }

  function bindWorkspaceResize() {
    els.leftResizer.addEventListener("pointerdown", beginPanelResize("left"));
    els.rightResizer.addEventListener("pointerdown", beginPanelResize("right"));
    els.leftResizer.addEventListener("keydown", onResizerKeyDown("left"));
    els.rightResizer.addEventListener("keydown", onResizerKeyDown("right"));
    window.addEventListener("pointermove", onWorkspacePointerMove);
    window.addEventListener("pointerup", stopPanelResize);
    window.addEventListener("pointercancel", stopPanelResize);
  }

  function onResizerKeyDown(side) {
    return (event) => {
      if (event.key === "ArrowLeft") {
        nudgePanelWidth(side, -16);
        event.preventDefault();
      } else if (event.key === "ArrowRight") {
        nudgePanelWidth(side, 16);
        event.preventDefault();
      }
    };
  }

  function beginPanelResize(side) {
    return (event) => {
      const rect = els.workspace.getBoundingClientRect();
      state.resize = {
        side,
        startX: event.clientX,
        startLeft: state.leftPanelWidth,
        startRight: state.rightPanelWidth,
        workspaceWidth: rect.width
      };
      document.body.style.cursor = "col-resize";
      event.preventDefault();
    };
  }

  function onWorkspacePointerMove(event) {
    if (!state.resize) return;

    const delta = event.clientX - state.resize.startX;
    const maxLeft = Math.min(MAX_LEFT_PANEL_WIDTH, state.resize.workspaceWidth - state.rightPanelWidth - MIN_CENTER_WIDTH);
    const maxRight = Math.min(MAX_RIGHT_PANEL_WIDTH, state.resize.workspaceWidth - state.leftPanelWidth - MIN_CENTER_WIDTH);

    if (state.resize.side === "left") {
      state.leftPanelWidth = clamp(state.resize.startLeft + delta, MIN_LEFT_PANEL_WIDTH, Math.max(MIN_LEFT_PANEL_WIDTH, maxLeft));
    } else {
      state.rightPanelWidth = clamp(state.resize.startRight - delta, MIN_RIGHT_PANEL_WIDTH, Math.max(MIN_RIGHT_PANEL_WIDTH, maxRight));
    }

    applyWorkspaceWidths();
  }

  function stopPanelResize() {
    if (!state.resize) return;
    state.resize = null;
    document.body.style.cursor = "";
    window.localStorage.setItem(`${WORKSPACE_WIDTH_STORAGE_KEY}.left`, String(state.leftPanelWidth));
    window.localStorage.setItem(`${WORKSPACE_WIDTH_STORAGE_KEY}.right`, String(state.rightPanelWidth));
  }

  function nudgePanelWidth(side, delta) {
    const workspaceWidth = els.workspace.getBoundingClientRect().width;
    if (side === "left") {
      const maxLeft = Math.min(MAX_LEFT_PANEL_WIDTH, workspaceWidth - state.rightPanelWidth - MIN_CENTER_WIDTH);
      state.leftPanelWidth = clamp(state.leftPanelWidth + delta, MIN_LEFT_PANEL_WIDTH, Math.max(MIN_LEFT_PANEL_WIDTH, maxLeft));
    } else {
      const maxRight = Math.min(MAX_RIGHT_PANEL_WIDTH, workspaceWidth - state.leftPanelWidth - MIN_CENTER_WIDTH);
      state.rightPanelWidth = clamp(state.rightPanelWidth - delta, MIN_RIGHT_PANEL_WIDTH, Math.max(MIN_RIGHT_PANEL_WIDTH, maxRight));
    }
    applyWorkspaceWidths();
  }

  function applyWorkspaceWidths() {
    els.workspace.style.setProperty("--left-panel-width", `${state.leftPanelWidth}px`);
    els.workspace.style.setProperty("--right-panel-width", `${state.rightPanelWidth}px`);
  }

  async function importAssets(files, asWatermark = false) {
    if (!files.length) return;
    const selected = new Map();
    for (const file of files) {
      const kind = assetKind(file, asWatermark);
      if (kind && !selected.has(kind)) selected.set(kind, file);
    }
    if (!selected.size) {
      setStatus(t(asWatermark ? "watermarkMissing" : "supportedFileMissing"));
      return;
    }
    for (const [kind, file] of selected) await importAsset(kind, file);
  }

  async function importAsset(kind, file) {
    if (kind === "audio" && state.isPreviewing) stopPreview();
    setStatus(t("importing", { name: file.name }));
    revokeAsset(kind);
    try {
      if (kind === "image") {
        if (file.name.toLowerCase().endsWith(".gif")) {
          state.media.image = await loadGif(file);
        } else {
          state.urls.image = URL.createObjectURL(file);
          state.media.image = await loadImage(state.urls.image);
        }
      } else if (kind === "watermark") {
        state.urls.watermark = URL.createObjectURL(file);
        state.media.watermark = await loadImage(state.urls.watermark);
      }
    } catch (error) {
      revokeAsset(kind);
      state.assets[kind] = null;
      updateAssetStates();
      setStatus(error.message || t("imageRequired"));
      return;
    }
    state.assets[kind] = {
      originalName: file.name,
      size: file.size,
      type: file.type
    };
    if (kind === "audio") {
      state.urls[kind] = URL.createObjectURL(file);
    }

    if (kind === "image") {
      state.project.imageTransform = { zoom: 1, offsetX: 0, offsetY: 0 };
    } else if (kind === "audio") {
      state.previewElapsed = 0;
      state.media.audio = file;
      state.project.export.outputName = outputNameForAudioFile(file.name);
      els.audioElement.src = state.urls.audio;
      els.audioElement.load();
      if (state.project.timeline.mode === "audio_full_length") {
        await waitForAudioMetadata();
      }
    } else {
      state.project.watermark.enabled = true;
    }

    if (kind === "audio") {
      setStatus(t("audioImported"));
    } else if (kind === "watermark") {
      setStatus(t("watermarkImported"));
    } else {
      setStatus(t("imageImported"));
    }

    updateAssetStates();
    syncFormFromState();
    drawPreview();
  }

  function revokeAsset(kind) {
    if (kind === "image" && state.media.image?.isGif) {
      state.previewDrawVersion += 1;
      state.media.image.close();
    }
    if (state.urls[kind]) {
      URL.revokeObjectURL(state.urls[kind]);
      state.urls[kind] = "";
    }
    if (kind === "image") state.media.image = null;
    if (kind === "audio") state.media.audio = null;
    if (kind === "watermark") state.media.watermark = null;
  }

  async function waitForAudioMetadata() {
    if (Number.isFinite(els.audioElement.duration) && els.audioElement.duration > 0) {
      updateAudioDurationFromMedia();
      return;
    }

    await new Promise((resolve) => {
      const onLoaded = () => {
        els.audioElement.removeEventListener("loadedmetadata", onLoaded);
        resolve();
      };
      els.audioElement.addEventListener("loadedmetadata", onLoaded);
    });
    updateAudioDurationFromMedia();
  }

  function updateAudioDurationFromMedia() {
    if (state.project.timeline.mode !== "audio_full_length") return;
    if (Number.isFinite(els.audioElement.duration) && els.audioElement.duration > 0) {
      state.project.timeline.durationSeconds = els.audioElement.duration;
      syncFormFromState();
      updateStatusReadouts();
    }
  }

  function onWindowPaste(event) {
    const files = Array.from(event.clipboardData.files || []);
    if (!files.length) return;
    event.preventDefault();
    importAssets(files).catch(error => setStatus(error.message));
  }

  async function filesFromDrop(event) {
    const items = Array.from(event.dataTransfer.items || []);
    const fileEntries = items
      .map((item) => (typeof item.webkitGetAsEntry === "function" ? item.webkitGetAsEntry() : null))
      .filter(Boolean);
    if (!fileEntries.length) {
      return Array.from(event.dataTransfer.files || []);
    }

    const nested = await Promise.all(fileEntries.map(readEntryFiles));
    return nested.flat();
  }

  async function readEntryFiles(entry) {
    if (entry.isFile) {
      return new Promise((resolve, reject) => {
        entry.file((file) => resolve([file]), reject);
      });
    }
    if (!entry.isDirectory) return [];
    const reader = entry.createReader();
    const entries = [];
    while (true) {
      const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
      if (!batch.length) break;
      entries.push(...batch);
    }
    const nested = await Promise.all(entries.map(readEntryFiles));
    return nested.flat();
  }

  function assetKind(file, asWatermark) {
    const name = file.name.toLowerCase();
    const dot = name.lastIndexOf(".");
    const extension = dot < 0 ? "" : name.slice(dot);
    if (asWatermark) return ACCEPTED_EXTENSIONS.watermark.includes(extension) ? "watermark" : null;
    if (ACCEPTED_EXTENSIONS.audio.includes(extension)) return "audio";
    return ACCEPTED_EXTENSIONS.image.includes(extension) ? "image" : null;
  }

  function selectedAspectId() {
    return aspectPresetIdFor(state.project.layout);
  }

  function selectedSizeId() {
    return sizePresetIdFor(state.project.layout, selectedAspectId());
  }

  function setCanvasPreset(aspectId, sizeId) {
    const dimensions = dimensionsForPreset(aspectId, sizeId);
    state.project.layout.width = dimensions.width;
    state.project.layout.height = dimensions.height;
    syncFormFromState();
    drawPreview();
  }

  function dimensionsForPreset(aspectId, sizeId) {
    const aspect = ASPECT_PRESETS.find((preset) => preset.id === aspectId) || ASPECT_PRESETS[0];
    const size = SIZE_PRESETS.find((preset) => preset.id === sizeId) || SIZE_PRESETS[1];
    if (aspect.width === aspect.height) {
      return { width: size.shortEdge, height: size.shortEdge };
    }
    if (aspect.width > aspect.height) {
      return {
        width: roundEven(size.shortEdge * (aspect.width / aspect.height)),
        height: size.shortEdge
      };
    }
    return {
      width: size.shortEdge,
      height: roundEven(size.shortEdge * (aspect.height / aspect.width))
    };
  }

  function aspectPresetIdFor(layout) {
    const ratio = layout.width / layout.height;
    const match = ASPECT_PRESETS.find((preset) => Math.abs(ratio - preset.width / preset.height) < 0.015);
    return match ? match.id : "16:9";
  }

  function sizePresetIdFor(layout, aspectId) {
    const aspect = ASPECT_PRESETS.find((preset) => preset.id === aspectId) || ASPECT_PRESETS[0];
    const shortEdge = aspect.width >= aspect.height ? layout.height : layout.width;
    const match = SIZE_PRESETS.find((preset) => Math.abs(shortEdge - preset.shortEdge) <= 2);
    return match ? match.id : "1080";
  }

  function newestShapesFirst() {
    return entriesByKind("visualizer_shape").filter(shape => shape.id !== "none").reverse();
  }

  function entriesByKind(kind) {
    return CATALOG.entries.filter((entry) => entry.kind === kind);
  }

  function getEntry(id) {
    return CATALOG.entries.find((entry) => entry.id === id);
  }

  function syncFormFromState() {
    updateAssetStates();
    els.durationInput.value = String(Number(state.project.timeline.durationSeconds.toFixed(2)));
    els.rangeInput.value = state.project.timeline.range || "";
    updateRangeControls();
    toggleActive(els.timelineSilentButton, state.project.timeline.mode === "silent");
    toggleActive(els.timelineAudioButton, state.project.timeline.mode === "audio_full_length");
    toggleActive(els.fitCropButton, state.project.layout.fitMode === "crop");
    toggleActive(els.fitLetterboxButton, state.project.layout.fitMode === "letterbox");
    els.fpsSelect.value = String(state.project.layout.fps);
    els.zoomInput.value = String(imageZoomValue());
    els.zoomValue.textContent = `${imageZoomValue().toFixed(2)}x`;
    els.shapeSelect.value = state.project.visualizer.shapeId;
    els.responseSelect.value = state.project.visualizer.responseProfileId;
    els.colorSelect.value = state.project.visualizer.colorId;
    syncDesign();
    els.barCountInput.value = String(Number(state.project.visualizer.parameters.barCount || 120));
    els.barCountValue.textContent = String(Number(state.project.visualizer.parameters.barCount || 120));
    for (const axis of ["Width", "Height"]) {
      const value = visualizerSizePercent(axis);
      els[`visualizer${axis}Input`].value = String(value);
      els[`visualizer${axis}Value`].textContent = `${value}%`;
    }
    els.watermarkEnabledInput.checked = state.project.watermark.enabled;
    els.watermarkEnabledInput.disabled = !state.assets.watermark;
    els.watermarkSizeSelect.value = state.project.watermark.size;
    els.watermarkOpacityInput.value = String(state.project.watermark.opacity);
    els.watermarkOpacityValue.textContent = `${Math.round(state.project.watermark.opacity)}%`;
    state.project.export = {
      ...defaultProject().export,
      ...(state.project.export || {})
    };
    els.outputNameInput.value = state.project.export.outputName;
    els.normalizeAudio.checked = state.project.export.normalizeAudio === true;
    updatePresetButtons();
    updateStatusReadouts();
    updateDownloadName();
    els.previewCanvas.width = state.project.layout.width;
    els.previewCanvas.height = state.project.layout.height;
    els.previewFrame.style.aspectRatio = `${state.project.layout.width} / ${state.project.layout.height}`;
  }

  function renderStaticState() {
    setStatus(state.status);
    els.resultMeta.textContent = state.resultMeta;
    updateAssetStates();
  }

  function updatePresetButtons() {
    const sizeId = selectedSizeId();
    const aspectId = selectedAspectId();
    Array.from(els.sizePresetButtons.children).forEach((button) => {
      toggleActive(button, button.dataset.id === sizeId);
    });
    Array.from(els.aspectPresetButtons.children).forEach((button) => {
      toggleActive(button, button.dataset.id === aspectId);
    });
  }

  function updateStatusReadouts() {
    els.canvasReadout.textContent = `${state.project.layout.width} x ${state.project.layout.height}`;
    els.previewReadout.textContent = `${state.project.layout.width} x ${state.project.layout.height} / ${state.project.layout.fps}fps`;
    updatePlaybackText();
  }

  function updateDownloadName() {
    const rawName = state.project.export.outputName || "banana-visualizer-output";
    const baseName = rawName.replace(/\.(?:webm|mp4)$/i, "");
    els.downloadLink.download = `${baseName}.webm`;
    els.mp4DownloadLink.download = `${baseName}.mp4`;
  }

  function setMp4DownloadState(active) {
    const isActive = Boolean(active && state.urls.mp4Output);
    els.mp4DownloadLink.classList.toggle("is-passive", !isActive);
    els.mp4DownloadLink.classList.toggle("primary", isActive);
    if (isActive) {
      els.mp4DownloadLink.href = state.urls.mp4Output;
      els.mp4DownloadLink.removeAttribute("aria-disabled");
      els.mp4DownloadLink.removeAttribute("tabindex");
      return;
    }
    els.mp4DownloadLink.removeAttribute("href");
    els.mp4DownloadLink.setAttribute("aria-disabled", "true");
    els.mp4DownloadLink.setAttribute("tabindex", "-1");
  }

  function setWebmDownloadState(active) {
    const isActive = Boolean(active && state.urls.output);
    els.downloadLink.classList.toggle("is-passive", !isActive);
    els.downloadLink.classList.toggle("primary", isActive);
    if (isActive) {
      els.downloadLink.href = state.urls.output;
      els.downloadLink.removeAttribute("aria-disabled");
      els.downloadLink.removeAttribute("tabindex");
      return;
    }
    els.downloadLink.removeAttribute("href");
    els.downloadLink.setAttribute("aria-disabled", "true");
    els.downloadLink.setAttribute("tabindex", "-1");
  }

  function updateAssetStates() {
    for (const kind of ["image", "audio", "watermark"]) {
      const name = state.assets[kind]?.originalName || "";
      const label = els[`${kind}AssetState`];
      label.textContent = name || t("notLoaded");
      label.title = name;
      label.classList.toggle("is-loaded", Boolean(name));
    }
  }

  function readWatermarkBounds(width, height) {
    if (!state.media.watermark) return null;
    const ratios = { small: 0.1, medium: 0.16, large: 0.24 };
    const targetWidth = Math.max(24, Math.min(width, width * (ratios[state.project.watermark.size] || 0.16)));
    const scale = targetWidth / state.media.watermark.naturalWidth;
    const targetHeight = state.media.watermark.naturalHeight * scale;
    const margin = Math.max(12, Math.min(width, height) * 0.035);
    const bounds = clampWatermarkPosition(
      {
        positionX: Number.isFinite(state.project.watermark.positionX) ? state.project.watermark.positionX : 0.84,
        positionY: Number.isFinite(state.project.watermark.positionY) ? state.project.watermark.positionY : 0.84
      },
      width,
      height,
      targetWidth,
      targetHeight,
      margin
    );
    return {
      x: bounds.x,
      y: bounds.y,
      width: targetWidth,
      height: targetHeight
    };
  }

  function clampWatermarkPosition(position, width = state.project.layout.width, height = state.project.layout.height, targetWidth = null, targetHeight = null, margin = null) {
    const safeWidth = Math.max(1, width);
    const safeHeight = Math.max(1, height);
    const actualMargin = margin ?? Math.max(12, Math.min(safeWidth, safeHeight) * 0.035);
    const ratios = { small: 0.1, medium: 0.16, large: 0.24 };
    const resolvedTargetWidth = targetWidth ?? Math.max(24, Math.min(safeWidth, safeWidth * (ratios[state.project.watermark.size] || 0.16)));
    const resolvedTargetHeight = targetHeight ?? (state.media.watermark ? state.media.watermark.naturalHeight * (resolvedTargetWidth / state.media.watermark.naturalWidth) : resolvedTargetWidth * 0.5);
    const maxX = Math.max(actualMargin, safeWidth - resolvedTargetWidth - actualMargin);
    const maxY = Math.max(actualMargin, safeHeight - resolvedTargetHeight - actualMargin);
    const baseX = Number.isFinite(position.positionX) ? position.positionX * safeWidth : 0.84 * safeWidth;
    const baseY = Number.isFinite(position.positionY) ? position.positionY * safeHeight : 0.84 * safeHeight;
    const x = clamp(baseX, actualMargin, maxX);
    const y = clamp(baseY, actualMargin, maxY);
    return {
      positionX: safeWidth > 0 ? x / safeWidth : 0,
      positionY: safeHeight > 0 ? y / safeHeight : 0,
      x,
      y
    };
  }

  function toggleActive(element, active) {
    element.classList.toggle("active", active);
  }

  function imageZoomValue() {
    return clamp(Number.isFinite(state.project.imageTransform.zoom) ? state.project.imageTransform.zoom : 0.3, 0.3, 3);
  }

  function visualizerSizePercent(axis) {
    const parameters = state.project.visualizer.parameters;
    const value = Number(parameters[`visualizer${axis}`] ?? parameters.visualizerSize ?? 55);
    return Number.isFinite(value) ? Math.round(clamp(value, 0, 100)) : 55;
  }

  async function togglePreview() {
    if (state.isPreviewing) {
      stopPreview();
      return;
    }

    if (state.assets.audio) {
      await ensureAudioGraph();
      if (usesScore(state.project.visualizer.shapeId) && state.media.audio) {
        const file = state.media.audio;
        els.playButton.disabled = true;
        await MetalReactor.prepare(file, fftInPlace);
        if (state.isRendering) return;
        els.playButton.disabled = false;
        if (file !== state.media.audio) return;
      }
      if (els.audioElement.ended || els.audioElement.currentTime >= els.audioElement.duration) {
        els.audioElement.currentTime = 0;
      }
      await els.audioElement.play();
    }

    state.isPreviewing = true;
    if (state.assets.audio) state.previewElapsed = els.audioElement.currentTime;
    else if (state.previewElapsed >= safeDuration()) state.previewElapsed = 0;
    state.previewStartedAt = performance.now() - state.previewElapsed * 1000;
    els.playButton.textContent = t("stop");
    startAnimation();
  }

  function stopPreview() {
    state.isPreviewing = false;
    els.playButton.textContent = t("playPreview");
    els.audioElement.pause();
    stopAnimation();
    drawPreview();
    updatePlaybackText();
  }

  function toggleAudioMute() {
    state.audioSettings.muted = !state.audioSettings.muted;
    applyAudioSettings();
    persistAudioSettings();
  }

  function applyAudioSettings() {
    const { volume, muted } = state.audioSettings;
    // Keep the signal feeding analysis and recording at full volume.
    if (state.audioGraph.outputGain) {
      state.audioGraph.outputGain.gain.value = muted ? 0 : volume;
    }
    syncAudioControls();
  }

  function syncAudioControls() {
    if (!els.audioVolumeInput || !els.audioMuteButton) return;
    const percent = Math.round(state.audioSettings.volume * 100);
    els.audioVolumeInput.value = String(percent);
    els.audioVolumeValue.textContent = `${percent}%`;
    els.audioMuteButton.textContent = state.audioSettings.muted ? t("unmuteAudio") : t("muteAudio");
    els.audioMuteButton.setAttribute("aria-pressed", String(state.audioSettings.muted));
    els.audioMuteButton.setAttribute(
      "aria-label",
      state.audioSettings.muted ? t("unmuteAudio") : t("muteAudio")
    );
  }

  async function ensureAudioGraph() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      throw new Error("Web Audio API is not available.");
    }

    if (!state.audioGraph.context) {
      state.audioGraph.context = new AudioContextClass();
      state.audioGraph.analyser = state.audioGraph.context.createAnalyser();
      state.audioGraph.analyser.fftSize = 2048;
      state.audioGraph.analyser.minDecibels = ANALYSER_MIN_DECIBELS;
      state.audioGraph.analyser.maxDecibels = ANALYSER_MAX_DECIBELS;
      state.audioGraph.analyser.smoothingTimeConstant = 0.72;
      state.audioGraph.outputGain = state.audioGraph.context.createGain();
      state.audioGraph.destination = state.audioGraph.context.createMediaStreamDestination();
      state.audioGraph.source = state.audioGraph.context.createMediaElementSource(els.audioElement);
      state.audioGraph.source.connect(state.audioGraph.analyser);
      state.audioGraph.analyser.connect(state.audioGraph.outputGain);
      state.audioGraph.outputGain.connect(state.audioGraph.context.destination);
      state.audioGraph.recordGain = state.audioGraph.context.createGain();
      state.audioGraph.analyser.connect(state.audioGraph.recordGain);
      state.audioGraph.recordGain.connect(state.audioGraph.destination);
      applyAudioSettings();
    }

    if (state.audioGraph.context.state === "suspended") {
      await state.audioGraph.context.resume();
    }
  }

  function startAnimation() {
    stopAnimation();
    const tick = async () => {
      if (!state.assets.audio) {
        state.previewElapsed = Math.min(safeDuration(), (performance.now() - state.previewStartedAt) / 1000);
      }
      await drawPreview();
      updatePlaybackText();
      if (!state.assets.audio && state.previewElapsed >= safeDuration()) {
        stopPreview();
        return;
      }
      if (state.isPreviewing) {
        state.animationFrame = window.requestAnimationFrame(tick);
      }
    };
    state.animationFrame = window.requestAnimationFrame(tick);
  }

  function stopAnimation() {
    if (state.animationFrame) {
      window.cancelAnimationFrame(state.animationFrame);
      state.animationFrame = 0;
    }
  }

  function safeDuration() {
    if (state.project.timeline.mode === "audio_full_length" && Number.isFinite(els.audioElement.duration) && els.audioElement.duration > 0) {
      return els.audioElement.duration;
    }
    return Math.max(0.3, Number(state.project.timeline.durationSeconds || 10));
  }

  function exportRange() {
    const timeline = state.project.timeline;
    if (!timeline.rangeEnabled) return {start:0, duration:safeDuration()};
    const text = timeline.range.normalize("NFKC").replace(/[ー−–—]/g, "-");
    const match = /^\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s*$/.exec(text);
    const start = Number(match?.[1]), end = Number(match?.[2]);
    if (!Number.isFinite(end) || !(end > start)) return {error:t("rangeInvalid")};
    const limit = state.assets.audio ? els.audioElement.duration : 3600;
    if (!Number.isFinite(limit) || end > limit) {
      return {error:Number.isFinite(limit) ? t("rangeTooLong",{limit:Math.floor(limit*1000)/1000}) : t("rangeInvalid")};
    }
    return {start, duration:Number((end-start).toFixed(9)) || end-start};
  }

  function updateRangeControls(validate = false) {
    const timeline = state.project.timeline;
    const active = Boolean(timeline.rangeEnabled);
    els.rangeEnabled.checked = active;
    els.rangeEnabled.disabled = state.isRendering;
    els.rangeInput.disabled = !active || state.isRendering;
    els.timelineSilentButton.disabled = active;
    els.timelineAudioButton.disabled = active;
    els.durationInput.disabled = active || timeline.mode === "audio_full_length";
    els.durationInput.parentElement.style.display = els.durationInput.disabled ? "none" : "";
    const range = exportRange();
    const show = active && (validate || timeline.range?.trim());
    els.rangeInput.setAttribute("aria-invalid", String(Boolean(show && range.error)));
    els.rangeHint.textContent = show ? range.error || t("rangeLength",{seconds:Number(range.duration.toFixed(6))}) : "";
    if (validate && range.error && !state.isRendering) els.rangeInput.focus();
    return range;
  }

  function handleAudioEnded() {
    if (state.isRendering) {
      stopRender();
      return;
    }
    if (state.isPreviewing) {
      stopPreview();
    }
  }

  async function measureExportGain(buffer, start, duration) {
    if (state.renderCancelRequested) throw createRenderAbortError();
    setStatus(currentLanguage === "ja" ? "書き出し範囲の音量を測定中…" : "Measuring export loudness…");
    const first = Math.round(start*buffer.sampleRate);
    const end = Math.min(buffer.length,Math.round((start+duration)*buffer.sampleRate));
    if (end<=first || buffer.sampleRate!==48000 || buffer.numberOfChannels>2) {
      throw new Error("Expected mono or stereo audio at 48 kHz");
    }
    const channels = Array.from({length:buffer.numberOfChannels},(_,i) =>
      buffer.getChannelData(i).slice(first,end));
    // MediaStreamDestination duplicates a mono input into its stereo output.
    if (state.renderMode === "analyzing" && channels.length === 1) channels.push(channels[0].slice());
    const worker = new Worker(els.normalizeAudio.dataset.worker,{type:"module"});
    let timer;
    try {
      return await new Promise((resolve,reject) => {
        worker.onmessage = event => Number.isFinite(event.data) ? resolve(event.data) : reject(new Error("Invalid gain"));
        worker.onerror = () => reject(new Error("Loudness analysis failed"));
        timer = setInterval(() => {
          if (state.renderCancelRequested) reject(createRenderAbortError());
        },100);
        worker.postMessage(channels,channels.map(channel=>channel.buffer));
      });
    } finally {
      clearInterval(timer);
      worker.terminate();
    }
  }

  async function renderProject() {
    if (state.isRendering) return;
    if (!state.assets.image && !state.assets.audio) {
      setStatus(t("mediaRequired"));
      return;
    }
    const range = updateRangeControls(true);
    if (range.error) return;
    if (state.isPreviewing) stopPreview();
    if (canUseWebCodecs()) {
      try {
        await renderProjectWithWebCodecs(range);
        return;
      } catch (error) {
        if (state.renderCancelRequested || error?.name === "AbortError") {
          cancelFastRender();
          return;
        }
        resetRenderUi();
        setStatus(t("webCodecsFallback"));
      }
    }

    try {
      await renderProjectWithMediaRecorder(range);
    } catch (error) {
      if (state.renderCancelRequested || error?.name === "AbortError") return cancelFastRender();
      resetRenderUi();
      setStatus(currentLanguage === "ja" ? "書き出しに失敗しました。音源と音量調整の設定をご確認ください。" : "Export failed. Check audio and loudness settings.");
    }
  }

  function canUseWebCodecs() {
    return Boolean(window.BananaMetalWebCodecsRenderer?.isSupported?.("webm", Boolean(state.assets.audio)));
  }

  function canUseMp4() {
    return Boolean(window.BananaMetalWebCodecsRenderer?.isSupported?.("mp4", Boolean(state.assets.audio)));
  }

  function restartVideoEncoding() {
    state.renderAudioAnalysis = null;
    spectrogramHistory.delete(state.renderCanvas);
    updateRenderProgress(0);
  }

  async function renderProjectWithWebCodecs(range) {
    if (state.assets.audio) {
      await ensureAudioGraph();
    }

    clearResult();
    els.previewCanvas.width = state.project.layout.width;
    els.previewCanvas.height = state.project.layout.height;
    state.renderCanvas = document.createElement("canvas");
    state.renderCanvas.width = state.project.layout.width;
    state.renderCanvas.height = state.project.layout.height;
    const sourceDuration = range.duration;
    state.renderDuration = sourceDuration;
    beginRenderUi("webcodecs");

    const result = await window.BananaMetalWebCodecsRenderer.render({
      canvas: state.renderCanvas,
      onRetry: restartVideoEncoding,
      width: state.project.layout.width,
      height: state.project.layout.height,
      fps: state.project.layout.fps,
      duration: sourceDuration,
      start: range.start,
      audioFile: state.media.audio,
      measureGain: els.normalizeAudio.checked ? measureExportGain : null,
      audioContext: state.audioGraph.context,
      drawFrame: (canvas, renderTime, audioBuffer) => drawCanvas(canvas, renderTime, audioBuffer),
      onProgress: ({ ratio }) => updateRenderProgress(ratio),
      shouldCancel: () => state.renderCancelRequested
    });

    if (state.renderCancelRequested) {
      throw createRenderAbortError();
    }
    completeRender(result.blob, result.duration);
  }

  async function convertToMp4() {
    if (state.isRendering || !state.urls.output) return;
    const range = updateRangeControls(true);
    if (range.error) return;
    if (!canUseMp4()) {
      setStatus(t("mp4Unavailable"));
      return;
    }
    if (state.isPreviewing) stopPreview();

    try {
      if (state.assets.audio) {
        await ensureAudioGraph();
      }

      if (state.urls.mp4Output) {
        URL.revokeObjectURL(state.urls.mp4Output);
        state.urls.mp4Output = "";
      }
      setMp4DownloadState(false);
      state.renderCanvas = document.createElement("canvas");
      state.renderCanvas.width = state.project.layout.width;
      state.renderCanvas.height = state.project.layout.height;
      const sourceDuration = range.duration;
      state.renderDuration = sourceDuration;
      beginMp4ConversionUi();

      const result = await window.BananaMetalWebCodecsRenderer.render({
        format: "mp4",
        canvas: state.renderCanvas,
        onRetry: restartVideoEncoding,
        width: state.project.layout.width,
        height: state.project.layout.height,
        fps: state.project.layout.fps,
        duration: sourceDuration,
        start: range.start,
        audioFile: state.media.audio,
        measureGain: els.normalizeAudio.checked ? measureExportGain : null,
        audioContext: state.audioGraph.context,
        drawFrame: (canvas, renderTime, audioBuffer) => drawCanvas(canvas, renderTime, audioBuffer),
        onProgress: ({ ratio }) => updateRenderProgress(ratio),
        shouldCancel: () => state.renderCancelRequested
      });

      if (state.renderCancelRequested) {
        throw createRenderAbortError();
      }
      completeMp4Render(result.blob, result.duration);
    } catch (error) {
      if (state.renderCancelRequested || error?.name === "AbortError") {
        cancelFastRender();
        return;
      }
      resetRenderUi();
      setStatus(t("mp4Failed"));
    }
  }

  async function renderProjectWithMediaRecorder(range) {
    if (state.isRendering) return;
    if (!window.MediaRecorder) {
      setStatus(t("mediaRecorderUnavailable"));
      return;
    }
    if (typeof HTMLCanvasElement === "undefined" || !HTMLCanvasElement.prototype.captureStream) {
      setStatus(t("canvasCaptureUnavailable"));
      return;
    }

    if (state.assets.audio) {
      await ensureAudioGraph();
    }

    clearResult();
    els.previewCanvas.width = state.project.layout.width;
    els.previewCanvas.height = state.project.layout.height;

    state.renderCanvas = document.createElement("canvas");
    state.renderCanvas.width = state.project.layout.width;
    state.renderCanvas.height = state.project.layout.height;
    state.renderOffset = range.start;
    state.renderDuration = range.duration;
    beginRenderUi("analyzing");
    if (state.assets.audio && els.normalizeAudio.checked) {
      const decoded = await new OfflineAudioContext(2,1,48000).decodeAudioData(await state.media.audio.arrayBuffer());
      state.audioGraph.recordGain.gain.value = await measureExportGain(decoded,range.start,range.duration);
    }
    await drawCanvas(state.renderCanvas, range.start);
    if (state.renderCancelRequested) throw createRenderAbortError();

    const stream = state.renderCanvas.captureStream(state.project.layout.fps);
    const composed = new MediaStream();
    stream.getVideoTracks().forEach((track) => composed.addTrack(track));
    if (state.assets.audio && state.audioGraph.destination) {
      state.audioGraph.destination.stream.getAudioTracks().forEach((track) => composed.addTrack(track));
    }

    const mimeType = pickMimeType();
    state.recordedChunks = [];
    state.recorder = new MediaRecorder(composed, mimeType ? { mimeType } : undefined);
    state.recorder.addEventListener("dataavailable", (event) => {
      if (event.data && event.data.size > 0) {
        state.recordedChunks.push(event.data);
      }
    });
    state.recorder.addEventListener("stop", finalizeRender);

    state.renderMode = "mediarecorder";

    if (state.assets.audio) {
      els.audioElement.currentTime = range.start;
      if (els.audioElement.seeking) {
        await new Promise(resolve => els.audioElement.addEventListener("seeked", resolve, {once:true}));
      }
      if (!state.isRendering) return;
      await els.audioElement.play();
    }

    state.renderStartedAt = performance.now();
    state.recorder.start(250);
    startBackgroundRender();

    window.clearTimeout(state.renderStopTimer);
    state.renderStopTimer = window.setTimeout(() => stopRender(), state.renderDuration * 1000);
  }

  function beginRenderUi(mode) {
    stopAnimation();
    state.previewDrawVersion += 1;
    state.isRendering = true;
    state.isPreviewing = false;
    state.renderMode = mode;
    state.renderCancelRequested = false;
    state.renderElapsed = 0;
    state.renderStartedAt = performance.now();
    els.renderButton.disabled = true;
    els.stopButton.disabled = false;
    els.stopButton.hidden = false;
    els.mp4Button.hidden = true;
    els.mp4Button.disabled = true;
    els.resultVideo.hidden = true;
    els.playButton.textContent = t("stop");
    els.playButton.disabled = true;
    beginRenderPresentation();
    updateRenderProgress(0);
  }

  function beginMp4ConversionUi() {
    stopAnimation();
    state.isRendering = true;
    state.isPreviewing = false;
    state.renderMode = "mp4";
    state.renderCancelRequested = false;
    state.renderElapsed = 0;
    state.renderStartedAt = performance.now();
    els.renderButton.disabled = true;
    els.mp4Button.disabled = true;
    els.stopButton.disabled = false;
    els.stopButton.hidden = false;
    els.playButton.textContent = t("stop");
    els.playButton.disabled = true;
    beginRenderPresentation();
    updateRenderProgress(0);
  }

  function resetRenderUi() {
    window.clearTimeout(state.renderStopTimer);
    stopBackgroundRender();
    stopAnimation();
    state.isRendering = false;
    state.isPreviewing = false;
    state.renderMode = "";
    state.renderCancelRequested = false;
    state.renderCanvas = null;
    state.renderAudioAnalysis = null;
    els.renderButton.disabled = false;
    els.stopButton.disabled = true;
    els.stopButton.hidden = true;
    els.mp4Button.hidden = !state.urls.output;
    els.mp4Button.disabled = Boolean(state.urls.output) ? !canUseMp4() : true;
    endRenderPresentation();
    els.playButton.disabled = false;
    els.playButton.textContent = t("playPreview");
  }

  function cancelFastRender() {
    resetRenderUi();
    setStatus(t("renderCanceled"));
    updatePlaybackText();
  }

  function createRenderAbortError() {
    const error = new Error("Render canceled.");
    error.name = "AbortError";
    return error;
  }

  function startBackgroundRender() {
    stopBackgroundRender();
    const tick = async () => {
      if (!state.isRendering || !state.renderCanvas) return;
      state.renderElapsed = Math.min(
        state.renderDuration,
        Math.max(0, (performance.now() - state.renderStartedAt) / 1000)
      );
      await drawCanvas(state.renderCanvas, state.renderOffset + state.renderElapsed);
      if (!state.isRendering) return;
      updateRenderProgress(state.renderDuration > 0 ? state.renderElapsed / state.renderDuration : 0);
      if (state.renderElapsed >= state.renderDuration) {
        stopRender();
        return;
      }
      state.renderFrame = window.requestAnimationFrame(tick);
    };
    state.renderFrame = window.requestAnimationFrame(tick);
  }

  function beginRenderPresentation() {
    els.normalizeAudio.disabled = true;
    updateRangeControls();
    els.previewSeek.disabled = true;
    els.previewCanvas.hidden = true;
    els.previewCanvas.setAttribute("aria-hidden", "true");
    els.renderProgressOverlay.hidden = false;
    els.audioMuteButton.disabled = true;
    els.audioVolumeInput.disabled = true;
    if (state.audioGraph.outputGain) {
      state.audioGraph.outputGain.gain.value = 0;
    }
  }

  function endRenderPresentation() {
    els.normalizeAudio.disabled = false;
    if (state.audioGraph.recordGain) state.audioGraph.recordGain.gain.value = 1;
    updateRangeControls();
    updatePlaybackText();
    els.previewCanvas.hidden = false;
    els.previewCanvas.removeAttribute("aria-hidden");
    els.renderProgressOverlay.hidden = true;
    els.audioMuteButton.disabled = false;
    els.audioVolumeInput.disabled = false;
    applyAudioSettings();
    drawPreview();
  }

  function stopBackgroundRender() {
    if (state.renderFrame) {
      window.cancelAnimationFrame(state.renderFrame);
      state.renderFrame = 0;
    }
  }

  function updateRenderProgress(ratio) {
    const percent = Math.round(clamp(ratio, 0, 1) * 100);
    const progressText = state.renderMode === "mp4"
      ? `${t("mp4Converting")} ${percent}%`
      : t("renderProgress", { percent });
    setStatus(progressText);
    els.renderProgressPercent.textContent = `${percent}%`;
    state.resultMeta = state.renderMode === "mp4"
      ? `${t("mp4Converting")} / ${percent}%`
      : `${t("renderingMeta")} / ${percent}%`;
    els.resultMeta.textContent = state.resultMeta;
  }

  function stopRender() {
    if (!state.isRendering) return;
    if (["webcodecs","mp4","analyzing"].includes(state.renderMode)) {
      state.renderCancelRequested = true;
      setStatus(t("renderStopping"));
      return;
    }
    window.clearTimeout(state.renderStopTimer);
    stopBackgroundRender();
    state.renderElapsed = Math.min(
      state.renderDuration,
      Math.max(0, (performance.now() - state.renderStartedAt) / 1000)
    );
    els.audioElement.pause();
    if (state.recorder && state.recorder.state !== "inactive") {
      state.recorder.stop();
    } else {
      finalizeRender();
    }
  }

  function finalizeRender() {
    const blob = new Blob(state.recordedChunks, { type: pickMimeType() || "video/webm" });
    const renderedDuration = state.renderElapsed || state.renderDuration || safeDuration();
    completeRender(blob, renderedDuration);
  }

  function completeRender(blob, renderedDuration) {
    if (state.urls.output) {
      URL.revokeObjectURL(state.urls.output);
      state.urls.output = "";
    }

    state.urls.output = URL.createObjectURL(blob);
    state.outputDuration = renderedDuration;
    resetRenderUi();
    state.resultMeta = `${formatBytes(blob.size)} / ${renderedDuration.toFixed(1)} sec`;
    els.resultMeta.textContent = state.resultMeta;
    els.resultVideo.hidden = false;
    els.resultVideo.src = state.urls.output;
    els.mp4Button.hidden = false;
    els.mp4Button.disabled = !canUseMp4();
    setWebmDownloadState(true);
    setMp4DownloadState(false);
    els.mp4ResultMeta.hidden = true;
    setStatus(t("renderCompleted"));
    updatePlaybackText();
  }

  function completeMp4Render(blob, renderedDuration) {
    state.urls.mp4Output = URL.createObjectURL(blob);
    resetRenderUi();
    setMp4DownloadState(true);
    els.mp4ResultMeta.hidden = false;
    els.mp4ResultMeta.textContent = `MP4: ${formatBytes(blob.size)} / ${renderedDuration.toFixed(1)} sec`;
    setStatus(t("mp4Completed"));
    updatePlaybackText();
  }

  function clearResult() {
    els.resultVideo.hidden = true;
    els.resultVideo.removeAttribute("src");
    els.resultVideo.load();
    setWebmDownloadState(false);
    setMp4DownloadState(false);
    els.mp4Button.hidden = true;
    els.stopButton.hidden = true;
    if (state.urls.output) {
      URL.revokeObjectURL(state.urls.output);
      state.urls.output = "";
    }
    if (state.urls.mp4Output) {
      URL.revokeObjectURL(state.urls.mp4Output);
      state.urls.mp4Output = "";
    }
    state.resultMeta = t("noOutput");
    els.resultMeta.textContent = state.resultMeta;
    state.renderDuration = 0;
    state.renderElapsed = 0;
    state.outputDuration = 0;
    state.renderAudioAnalysis = null;
    els.mp4ResultMeta.hidden = true;
    els.mp4ResultMeta.textContent = "";
  }

  function setStatus(message) {
    state.status = message;
    els.statusText.textContent = message;
  }

  function drawPreview() {
    const version = ++state.previewDrawVersion;
    const time = state.assets.audio ? els.audioElement.currentTime : state.previewElapsed;
    return drawCanvas(els.previewCanvas, time, null, () => version === state.previewDrawVersion)
      .catch((error) => {
        if (version === state.previewDrawVersion) setStatus(error.message);
      });
  }

  async function drawCanvas(canvas, renderTime = null, renderAudioBuffer = null, isCurrent = () => true) {
    const file = usesScore(state.project.visualizer.shapeId) && state.media.audio;
    let track;
    if (file) {
      const message = t("reactorAnalysis");
      const previous = state.status;
      const notify = !state.isRendering && !MetalReactor.cached(file);
      if (notify) setStatus(message);
      track = await MetalReactor.prepare(file, fftInPlace);
      if (notify && state.status === message) setStatus(track ? previous : t("reactorFallback"));
      if (!isCurrent()) return;
    }
    const image = state.media.image;
    const imageFrame = image?.isGif ? await image.frameAt(renderTime || 0) : image;
    if (!isCurrent()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#151c21");
    gradient.addColorStop(1, "#070a0d");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    if (image) {
      drawBackground(ctx, image, width, height, imageFrame);
      ctx.fillStyle = "rgba(0, 0, 0, 0.18)";
      ctx.fillRect(0, 0, width, height);
    } else if (!state.assets.audio && !usesScore(state.project.visualizer.shapeId)) {
      ctx.fillStyle = "rgba(238, 244, 247, 0.86)";
      ctx.font = `${Math.max(14, width * 0.012)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(t("stillImage"), width / 2, height / 2);
    }

    const color = getEntry(state.project.visualizer.colorId)?.defaults || {};
    const base = typeof color.base === "string" ? color.base : "#ffffff";
    const accent = typeof color.accent === "string" ? color.accent : "#ddf6ff";
    const peak = typeof color.peak === "string" ? color.peak : "#ffffff";
    if (usesScore(state.project.visualizer.shapeId)) {
      if (Harmonics.fields[state.project.visualizer.shapeId]) {
        const visual=state.project.visualizer;
        Harmonics.draw(ctx,readVisualizerBounds(width,height),track,renderTime || 0,visual,
          file && !track ? readVisualizerValues(renderTime,renderAudioBuffer) : null);
      } else if (state.project.visualizer.shapeId === "calabi_yau") {
        const visual = state.project.visualizer;
        MetalReactor.drawCalabi(ctx, readVisualizerBounds(width,height), track, renderTime || 0,
          visual.parameters, visual.colorId === "monochrome", getEntry(visual.responseProfileId)?.defaults,
          file && !track ? readVisualizerValues(renderTime, renderAudioBuffer) : null);
      } else if (state.project.visualizer.shapeId === "wave_sieve" && (!file || track)) {
        const visual = state.project.visualizer;
        MetalReactor.drawSieve(ctx, readVisualizerBounds(width, height), track, renderTime || 0,
          visual.parameters.barCount, visual.colorId === "monochrome", getEntry(visual.responseProfileId)?.defaults,
          visual.parameters.sieve ?? {});
      } else if (file && !track) {
        drawRadial(ctx, readVisualizerValues(renderTime, renderAudioBuffer), readVisualizerBounds(width, height), accent, peak, true);
      } else {
        MetalReactor.draw(ctx, readVisualizerBounds(width, height), track, renderTime || 0,
          state.project.visualizer.parameters.barCount, state.project.visualizer.colorId === "monochrome",
          colorsAtTime(state.project.visualizer,renderTime || 0,canvas === els.previewCanvas), state.project.visualizer.shapeId === "metal_reactor"
            ? state.project.visualizer.parameters.reactorShape : state.project.visualizer.shapeId,
          state.project.visualizer.parameters.reactorInward, diskInclination(state.project.visualizer), safeDuration());
      }
    } else if (state.project.visualizer.shapeId === "scrolling_spectrogram") {
      drawSpectrogram(ctx, readVisualizerBounds(width, height), renderTime || 0, renderAudioBuffer, accent);
    } else if (state.project.visualizer.shapeId !== "none") {
      const values = readVisualizerValues(renderTime, renderAudioBuffer);
      const bounds = readVisualizerBounds(width, height);
      drawVisualizer(ctx, values, bounds, accent, peak, base);
    }

    if (state.project.watermark.enabled && state.media.watermark) {
      drawWatermark(ctx, state.media.watermark, width, height);
    }
  }

  function drawBackground(ctx, image, width, height, drawable = image) {
    const transform = clampImageTransform(state.project.imageTransform, image, state.project.layout);
    if (state.project.layout.fitMode === "letterbox") {
      const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      const drawX = (width - drawWidth) / 2;
      const drawY = (height - drawHeight) / 2;
      ctx.drawImage(drawable, drawX, drawY, drawWidth, drawHeight);
      return;
    }

    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight) * transform.zoom;
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    const offsetScaleX = width / state.project.layout.width;
    const offsetScaleY = height / state.project.layout.height;
    const drawX = (width - drawWidth) / 2 + transform.offsetX * offsetScaleX;
    const drawY = (height - drawHeight) / 2 + transform.offsetY * offsetScaleY;
    ctx.drawImage(drawable, drawX, drawY, drawWidth, drawHeight);
  }

  function readVisualizerValues(renderTime = null, renderAudioBuffer = null) {
    const count = Math.min(160, Math.max(24, Number(state.project.visualizer.parameters.barCount || 96)));
    if (renderAudioBuffer && Number.isFinite(renderTime)) {
      return readAudioBufferValues(renderAudioBuffer, renderTime, count);
    }

    const phaseTime = Number.isFinite(renderTime) ? renderTime * 1000 : performance.now();
    let values = Array.from({ length: count }, (_, index) => {
      const t = phaseTime / 620;
      return 0.16 + Math.abs(Math.sin(t + index * 0.43)) * 0.48;
    });

    const analyser = state.audioGraph.analyser;
    if (analyser && (state.isPreviewing || state.isRendering)) {
      const source = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(source);
      const response = getEntry(state.project.visualizer.responseProfileId)?.defaults || {};
      const lowGain = Number(response.lowGain || 1.2);
      const midGain = Number(response.midGain || 1);
      const highGain = Number(response.highGain || 0.8);
      const sampleRate = state.audioGraph.context ? state.audioGraph.context.sampleRate : 44100;
      const edges = buildLogBandEdges(source.length, count, sampleRate);
      values = Array.from({ length: count }, (_, index) => {
        const { start, end } = readBandRange(edges, index, source.length);
        let sum = 0;
        for (let i = start; i < end; i += 1) sum += source[i];
        const bandCenter = index / count;
        const gain = bandCenter < 0.33 ? lowGain : bandCenter < 0.66 ? midGain : highGain;
        return clamp(
          (sum / (end - start) / 255) * gain,
          0,
          VISUALIZER_INTERNAL_CEILING
        );
      });
      values = applySpatialSmoothing(values, Number(response.spatialSmoothing || 0));
    }

    return normalizeVisualizerValues(values);
  }

  function readAudioBufferValues(audioBuffer, timeSeconds, count, peaksOnly = false) {
    const fftSize = 2048;
    const sampleRate = audioBuffer.sampleRate;
    if (!state.renderAudioAnalysis || state.renderAudioAnalysis.buffer !== audioBuffer) {
      state.renderAudioAnalysis = {
        buffer: audioBuffer,
        sampleRate,
        fftSize,
        real: new Float32Array(fftSize),
        imaginary: new Float32Array(fftSize),
        hann: Float64Array.from({length:fftSize}, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (fftSize - 1))),
        channels: Array.from(
          { length: Math.min(2, audioBuffer.numberOfChannels) },
          (_, index) => audioBuffer.getChannelData(index)
        ),
        edges: buildLogBandEdges(fftSize / 2, count, sampleRate),
        previousValues: null,
        lastTime: -Infinity
      };
    }

    const analysis = state.renderAudioAnalysis;
    if (analysis.edges.length !== count + 1) {
      analysis.edges = buildLogBandEdges(fftSize / 2, count, sampleRate);
    }

    const { real, imaginary, hann } = analysis;
    imaginary.fill(0);
    const center = Math.floor(Math.max(0, timeSeconds) * sampleRate);
    const start = center - Math.floor(fftSize / 2);
    for (let index = 0; index < fftSize; index += 1) {
      const sourceIndex = start + index;
      let sample = 0;
      if (sourceIndex >= 0 && sourceIndex < audioBuffer.length) {
        for (const channel of analysis.channels) sample += channel[sourceIndex] || 0;
        sample /= Math.max(1, analysis.channels.length);
      }
      real[index] = sample * hann[index];
    }

    fftInPlace(real, imaginary);
    if (peaksOnly) {
      const spectrum = Float32Array.from(real.subarray(0, fftSize / 2), (value, bin) =>
        20 * Math.log10(Math.hypot(value, imaginary[bin]) / (fftSize / 4))
      );
      return spectrogramPeaks(spectrum, analysis.edges);
    }
    const response = getEntry(state.project.visualizer.responseProfileId)?.defaults || {};
    const lowGain = Number(response.lowGain || 1.2);
    const midGain = Number(response.midGain || 1);
    const highGain = Number(response.highGain || 0.8);
    const normalization = fftSize / 4;
    let values = Array.from({ length: count }, (_, index) => {
      const { start: startBin, end: endBin } = readBandRange(
        analysis.edges,
        index,
        fftSize / 2
      );
      let sumSquares = 0;
      for (let bin = startBin; bin < endBin; bin += 1) {
        const magnitude = Math.hypot(real[bin], imaginary[bin]) / normalization;
        sumSquares += magnitude * magnitude;
      }
      const amplitude = Math.sqrt(sumSquares / (endBin - startBin));
      const decibels = 20 * Math.log10(Math.max(amplitude, 1e-8));
      const level = (decibels - ANALYSER_MIN_DECIBELS)
        / (ANALYSER_MAX_DECIBELS - ANALYSER_MIN_DECIBELS);
      const bandCenter = index / count;
      const gain = bandCenter < 0.33 ? lowGain : bandCenter < 0.66 ? midGain : highGain;
      return clamp(level * gain, 0, VISUALIZER_INTERNAL_CEILING);
    });

    values = applySpatialSmoothing(values, Number(response.spatialSmoothing || 0));
    const frameGap = timeSeconds - analysis.lastTime;
    if (
      !analysis.previousValues
      || analysis.previousValues.length !== values.length
      || frameGap < 0
      || frameGap > 0.25
    ) {
      analysis.previousValues = values.slice();
    } else {
      const release = clamp(Number(response.temporalSmoothing || 0.78), 0, 0.95);
      values = values.map((value, index) => {
        const previous = analysis.previousValues[index] || 0;
        return value >= previous
          ? previous * 0.2 + value * 0.8
          : previous * release + value * (1 - release);
      });
      analysis.previousValues = values.slice();
    }
    analysis.lastTime = timeSeconds;
    return normalizeVisualizerValues(values);
  }

  function fftInPlace(real, imaginary) {
    const size = real.length;
    for (let index = 1, reverse = 0; index < size; index += 1) {
      let bit = size >> 1;
      while (reverse & bit) {
        reverse ^= bit;
        bit >>= 1;
      }
      reverse ^= bit;
      if (index < reverse) {
        [real[index], real[reverse]] = [real[reverse], real[index]];
        [imaginary[index], imaginary[reverse]] = [imaginary[reverse], imaginary[index]];
      }
    }

    for (let length = 2; length <= size; length <<= 1) {
      const angle = (-2 * Math.PI) / length;
      const stepReal = Math.cos(angle);
      const stepImaginary = Math.sin(angle);
      for (let offset = 0; offset < size; offset += length) {
        let currentReal = 1;
        let currentImaginary = 0;
        const half = length >> 1;
        for (let index = 0; index < half; index += 1) {
          const even = offset + index;
          const odd = even + half;
          const productReal = currentReal * real[odd] - currentImaginary * imaginary[odd];
          const productImaginary = currentReal * imaginary[odd] + currentImaginary * real[odd];
          real[odd] = real[even] - productReal;
          imaginary[odd] = imaginary[even] - productImaginary;
          real[even] += productReal;
          imaginary[even] += productImaginary;
          const nextReal = currentReal * stepReal - currentImaginary * stepImaginary;
          currentImaginary = currentReal * stepImaginary + currentImaginary * stepReal;
          currentReal = nextReal;
        }
      }
    }
  }

  function spectrogramPeaks(spectrum, edges) {
    const peaks = new Float32Array(edges.length - 1);
    let strongest = -Infinity;
    for (let bin = edges[0]; bin < edges[edges.length - 1]; bin++) {
      strongest = Math.max(strongest, spectrum[bin]);
    }
    const floor = Math.max(-68, strongest - 26);
    for (let band = 0; band < peaks.length; band++) {
      for (let bin = Math.max(1, edges[band]); bin < Math.min(spectrum.length - 1, edges[band + 1]); bin++) {
        const level = spectrum[bin];
        if (level > floor && level > spectrum[bin - 1] && level >= spectrum[bin + 1]) {
          peaks[band] = Math.max(peaks[band], clamp((level - floor) / 24, 0, 1));
        }
      }
    }
    return Array.from(peaks, (level, band) => ({ level, band }))
      .filter(({ level }) => level >= 0.18)
      .sort((a, b) => b.level - a.level)
      .slice(0, 8);
  }

  function drawSpectrogram(ctx, bounds, time, audioBuffer, accent) {
    const columns = 120;
    const columnsPerSecond = 30;
    const bands = Math.min(160, Math.max(24, Number(state.project.visualizer.parameters.barCount || 96)));
    const tick = Math.floor(time * columnsPerSecond);
    const source = audioBuffer || state.media.audio;
    const overImage = Boolean(state.media.image);
    let history = spectrogramHistory.get(ctx.canvas);
    if (!history || history.source !== source || history.bands !== bands || tick < history.tick) {
      history = { samples: [], source, bands, tick: Math.max(-1, tick - columns) };
      spectrogramHistory.set(ctx.canvas, history);
    }
    const steps = Math.min(columns, tick - history.tick);
    if (steps > 0) {
      for (let column = 0; column < steps; column++) {
        // Live analysis only has the current spectrum; leave missed samples blank.
        if (!source || (!audioBuffer && (column < steps - 1 || !(state.isPreviewing || state.isRendering)))) continue;
        const sampleTick = tick - steps + column + 1;
        const sampleTime = sampleTick / columnsPerSecond;
        const analyser = state.audioGraph.analyser;
        let values;
        if (audioBuffer) {
          values = readAudioBufferValues(audioBuffer, sampleTime, bands, true);
        } else if (analyser) {
          const spectrum = new Float32Array(analyser.frequencyBinCount);
          analyser.getFloatFrequencyData(spectrum);
          values = spectrogramPeaks(spectrum, buildLogBandEdges(spectrum.length, bands, state.audioGraph.context.sampleRate));
        } else {
          continue;
        }
        const previous = history.samples.at(-1);
        const candidates = previous && sampleTick - previous.tick <= 3 ? [...previous.peaks] : [];
        const peaks = values.map(peak => {
          let closest = -1;
          let distance = Math.max(2, bands * 0.05);
          for (let i = 0; i < candidates.length; i++) {
            const gap = Math.abs(candidates[i].band - peak.band);
            if (gap < distance) {
              closest = i;
              distance = gap;
            }
          }
          if (closest === -1) return peak;
          const [match] = candidates.splice(closest, 1);
          return { ...peak, fromBand: match.band, fromTick: previous.tick };
        });
        history.samples.push({ tick: sampleTick, peaks });
      }
      history.samples = history.samples.filter(sample => sample.tick > tick - columns);
      history.tick = tick;
    }
    const { x, y, width, height } = bounds;
    ctx.save();
    if (!overImage) {
      ctx.fillStyle = "#f3f1e9";
      ctx.fillRect(x, y, width, height);
    }
    ctx.beginPath();
    ctx.rect(x, y, width, height);
    ctx.clip();
    const paths = Array.from({ length: 5 }, () => new Path2D());
    const columnWidth = width / columns;
    const bandY = band => y + height * (0.95 - 0.9 * (band + 0.5) / bands);
    for (const sample of history.samples) {
      const age = tick - sample.tick;
      const endX = x + width - (age + 0.5) * columnWidth;
      const fade = Math.sqrt(1 - age / columns);
      for (const peak of sample.peaks) {
        const strength = peak.level * fade;
        if (strength < 0.12) continue;
        const path = paths[Math.min(paths.length - 1, Math.floor(strength * paths.length))];
        const endY = bandY(peak.band);
        const startX = peak.fromTick === undefined
          ? endX - columnWidth * 0.25
          : endX - (sample.tick - peak.fromTick) * columnWidth;
        path.moveTo(startX, bandY(peak.fromBand ?? peak.band));
        path.lineTo(endX, endY);
      }
    }
    ctx.lineCap = "round";
    ctx.lineWidth = clamp(ctx.canvas.width / 680, 0.9, 4);
    ctx.strokeStyle = overImage ? accent : "#253846";
    if (overImage) {
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = ctx.lineWidth * 2.5;
    }
    paths.forEach((path, index) => {
      ctx.globalAlpha = (index + 1) / paths.length * 0.9;
      ctx.stroke(path);
    });
    ctx.restore();
  }

  function drawVisualizer(ctx, values, bounds, accent, peak, base) {
    const shapeId = state.project.visualizer.shapeId;
    const displayValues = balanceVisualizerValues(values);
    ctx.shadowColor = accent;
    ctx.shadowBlur = 14;

    if (shapeId === "line_spectrum" || shapeId === "filled_spectrum") {
      drawSpectrum(ctx, displayValues, bounds, accent, peak, base, shapeId === "filled_spectrum");
    } else if (shapeId === "radial_bars" || shapeId === "ring_waveform") {
      drawRadial(ctx, displayValues, bounds, accent, peak, shapeId === "ring_waveform");
    } else if (shapeId === "led_bars") {
      drawLedBars(ctx, displayValues, bounds, accent, peak, base);
    } else {
      drawVerticalBars(ctx, displayValues, bounds, accent, peak);
    }

    ctx.shadowBlur = 0;
  }

  function drawVerticalBars(ctx, values, bounds, accent, peak) {
    const baseY = bounds.y + bounds.height * 0.87;
    const maxHeight = bounds.height * 0.28;
    const left = bounds.x + bounds.width * 0.06;
    const width = bounds.width * 0.88;
    const gap = 3;
    const barWidth = Math.max(2, (width - gap * (values.length - 1)) / values.length);
    values.forEach((value, index) => {
      const x = left + index * (barWidth + gap);
      const h = Math.max(3, value * maxHeight);
      const gradient = ctx.createLinearGradient(0, baseY - h, 0, baseY);
      gradient.addColorStop(0, peak);
      gradient.addColorStop(1, accent);
      ctx.fillStyle = gradient;
      ctx.fillRect(x, baseY - h, barWidth, h);
    });
  }

  function drawSpectrum(ctx, values, bounds, accent, peak, base, filled) {
    const visualizerHeight = bounds.height * 0.92;
    const baseline = bounds.y + bounds.height * 0.985;
    const left = bounds.x;
    const width = bounds.width;
    ctx.beginPath();
    values.forEach((value, index) => {
      const x = left + (index / (values.length - 1)) * width;
      const y = baseline - value * visualizerHeight;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.lineWidth = 2;
    ctx.strokeStyle = accent;
    ctx.stroke();
    ctx.lineTo(left + width, baseline);
    ctx.lineTo(left, baseline);
    ctx.closePath();
    const fill = ctx.createLinearGradient(0, baseline - visualizerHeight, 0, baseline);
    fill.addColorStop(0, filled ? `${accent}cc` : `${accent}88`);
    fill.addColorStop(1, filled ? `${base}33` : `${base}14`);
    ctx.fillStyle = fill;
    ctx.fill();
    if (filled) {
      ctx.beginPath();
      values.forEach((value, index) => {
        const x = left + (index / (values.length - 1)) * width;
        const y = baseline - value * visualizerHeight;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = peak;
      ctx.stroke();
    }
  }

  function drawRadial(ctx, values, bounds, accent, peak, isRing) {
    const radialValues = blendRadialSeam(values);
    const centerX = bounds.x + bounds.width / 2;
    const centerY = bounds.y + bounds.height * 0.5;
    const radialSpan = Math.min(bounds.width, bounds.height);
    const radius = 0.24;
    const amplitude = 0.18;
    if (isRing) {
      ctx.beginPath();
      radialValues.forEach((value, index) => {
        const angle = (index / radialValues.length) * Math.PI * 2 - Math.PI / 2;
        const r = radius + value * amplitude;
        const x = centerX + Math.cos(angle) * r * bounds.width;
        const y = centerY + Math.sin(angle) * r * bounds.height;
        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.lineWidth = 2;
      ctx.strokeStyle = peak;
      ctx.stroke();
      ctx.lineWidth = 6;
      ctx.strokeStyle = `${accent}22`;
      ctx.stroke();
      return;
    }

    radialValues.forEach((value, index) => {
      const angle = (index / radialValues.length) * Math.PI * 2 - Math.PI / 2;
      const inner = radius;
      const outer = radius + value * amplitude;
      const x1 = centerX + Math.cos(angle) * inner * bounds.width;
      const y1 = centerY + Math.sin(angle) * inner * bounds.height;
      const x2 = centerX + Math.cos(angle) * outer * bounds.width;
      const y2 = centerY + Math.sin(angle) * outer * bounds.height;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = Math.max(1.4, radialSpan / radialValues.length * 0.42);
      ctx.strokeStyle = value > 0.72 ? peak : accent;
      ctx.stroke();
    });
  }

  function balanceVisualizerValues(values) {
    if (values.length < 2) return values;

    const frequencyBalanced = values.map((value, index) => {
      const ratio = index / (values.length - 1);
      const eased = ratio * ratio * (3 - 2 * ratio);
      const exponent = lerp(VISUALIZER_LOW_EXPONENT, VISUALIZER_HIGH_EXPONENT, eased);
      const dynamicLevel = Math.max(
        0,
        (value - VISUALIZER_MIN_LEVEL) / (1 - VISUALIZER_MIN_LEVEL)
      );
      return VISUALIZER_MIN_LEVEL
        + Math.pow(dynamicLevel, exponent) * (1 - VISUALIZER_MIN_LEVEL);
    });

    return applyAdaptiveBandCompression(frequencyBalanced)
      .map((value) => softLimitVisualizerLevel(value));
  }

  function applyAdaptiveBandCompression(values) {
    if (values.length < 3) return values;

    // A local fixed threshold keeps preview and offline exports deterministic.
    const radius = Math.max(2, Math.round(values.length * VISUALIZER_ADAPTIVE_WINDOW_RATIO));
    const targetGains = values.map((_, index) => {
      let localPeak = 0;
      const start = Math.max(0, index - radius);
      const end = Math.min(values.length - 1, index + radius);
      for (let neighbor = start; neighbor <= end; neighbor += 1) {
        localPeak = Math.max(localPeak, values[neighbor]);
      }

      let gain = 1;
      while (
        localPeak * gain > VISUALIZER_ADAPTIVE_TARGET
        && gain > VISUALIZER_ADAPTIVE_MIN_GAIN
      ) {
        gain *= VISUALIZER_ADAPTIVE_STEP;
      }
      return Math.max(VISUALIZER_ADAPTIVE_MIN_GAIN, gain);
    });

    let smoothedGains = targetGains;
    for (let pass = 0; pass < VISUALIZER_ADAPTIVE_SMOOTHING_PASSES; pass += 1) {
      smoothedGains = smoothedGains.map((gain, index, source) => {
        const previous = source[Math.max(0, index - 1)];
        const next = source[Math.min(source.length - 1, index + 1)];
        const smoothed = (previous + gain * 2 + next) / 4;
        return Math.min(smoothed, targetGains[index]);
      });
    }

    return values.map((value, index) => value * smoothedGains[index]);
  }

  function softLimitVisualizerLevel(value) {
    if (value <= VISUALIZER_SOFT_LIMIT_KNEE) return value;

    const ratio = clamp(
      (value - VISUALIZER_SOFT_LIMIT_KNEE) / (1 - VISUALIZER_SOFT_LIMIT_KNEE),
      0,
      1
    );
    const curveStrength = 2.4;
    const curved = (1 - Math.exp(-curveStrength * ratio))
      / (1 - Math.exp(-curveStrength));
    return lerp(VISUALIZER_SOFT_LIMIT_KNEE, VISUALIZER_SOFT_LIMIT_CEILING, curved);
  }

  function blendRadialSeam(values) {
    if (values.length < 8) return values;

    const blended = values.slice();
    const blendCount = Math.min(16, Math.max(4, Math.round(values.length * 0.08)));
    const sampleCount = Math.min(4, blendCount);
    let edgeTotal = 0;
    for (let index = 0; index < sampleCount; index += 1) {
      edgeTotal += values[index] + values[values.length - 1 - index];
    }
    const seamLevel = edgeTotal / (sampleCount * 2);

    for (let offset = 0; offset < blendCount; offset += 1) {
      const ratio = blendCount === 1 ? 1 : offset / (blendCount - 1);
      const eased = ratio * ratio * (3 - 2 * ratio);
      const endIndex = values.length - 1 - offset;
      blended[offset] = lerp(seamLevel, values[offset], eased);
      blended[endIndex] = lerp(seamLevel, values[endIndex], eased);
    }

    return blended;
  }

  function drawLedBars(ctx, values, bounds, accent, peak, base) {
    const visualizerHeight = bounds.height * 0.28;
    const baseline = bounds.y + bounds.height * 0.87;
    const left = bounds.x + bounds.width * 0.06;
    const width = bounds.width * 0.88;
    const gap = 4;
    const segmentGap = 3;
    const segmentCount = 9;
    const barWidth = Math.max(3, (width - gap * (values.length - 1)) / values.length);
    const segmentHeight = Math.max(3, (visualizerHeight - segmentGap * (segmentCount - 1)) / segmentCount);
    values.forEach((value, index) => {
      const x = left + index * (barWidth + gap);
      const lit = Math.max(1, Math.round(value * segmentCount));
      for (let segment = 0; segment < segmentCount; segment += 1) {
        const y = baseline - (segment + 1) * segmentHeight - segment * segmentGap;
        ctx.fillStyle = segment < lit ? (segment > segmentCount * 0.72 ? peak : accent) : `${base}20`;
        ctx.fillRect(x, y, barWidth, segmentHeight);
      }
    });
  }

  function drawWatermark(ctx, image, width, height) {
    const ratios = { small: 0.1, medium: 0.16, large: 0.24 };
    const targetWidth = Math.max(24, Math.min(width, width * (ratios[state.project.watermark.size] || 0.16)));
    const scale = targetWidth / image.naturalWidth;
    const targetHeight = image.naturalHeight * scale;
    const bounds = resolveWatermarkBounds(width, height, targetWidth, targetHeight);
    ctx.save();
    ctx.globalAlpha = clamp(state.project.watermark.opacity, 0, 100) / 100;
    ctx.drawImage(image, bounds.x, bounds.y, targetWidth, targetHeight);
    ctx.restore();
  }

  function resolveWatermarkBounds(width, height, targetWidth, targetHeight) {
    const margin = Math.max(12, Math.min(width, height) * 0.035);
    const maxX = Math.max(margin, width - targetWidth - margin);
    const maxY = Math.max(margin, height - targetHeight - margin);
    const normalizedX = Number.isFinite(state.project.watermark.positionX) ? state.project.watermark.positionX : 0.84;
    const normalizedY = Number.isFinite(state.project.watermark.positionY) ? state.project.watermark.positionY : 0.84;
    const x = clamp(normalizedX * width, margin, maxX);
    const y = clamp(normalizedY * height, margin, maxY);
    return { x, y, width: targetWidth, height: targetHeight, margin };
  }

  function readVisualizerBounds(width, height) {
    const base = visualizerBoundsForSize(width, height);
    const offset = visualizerOffset();
    const shiftedX = base.x + (offset.x * width) / state.project.layout.width;
    const shiftedY = base.y + (offset.y * height) / state.project.layout.height;
    return clampVisualizerBounds(base, shiftedX, shiftedY, width, height);
  }

  function clampVisualizerBounds(base, x, y, width, height) {
    const paint = visualizerPaintBounds({ x: 0, y: 0, width: base.width, height: base.height });
    const minX = -paint.x;
    const maxX = width - (paint.x + paint.width);
    const minY = -paint.y;
    const maxY = height - (paint.y + paint.height);
    return {
      x: clampVisualizerOrigin(x, minX, maxX),
      y: clampVisualizerOrigin(y, minY, maxY),
      width: base.width,
      height: base.height
    };
  }

  function clampVisualizerOrigin(value, min, max) {
    return min <= max ? clamp(value, min, max) : clamp(value, max, min);
  }

  function readVisualizerPaintBounds(width, height) {
    return visualizerPaintBounds(readVisualizerBounds(width, height));
  }

  function visualizerPaintBounds(bounds) {
    const shapeId = state.project.visualizer.shapeId;
    if (shapeId === "scrolling_spectrogram" || usesScore(shapeId)) return bounds;
    const count = Math.min(160, Math.max(24, Number(state.project.visualizer.parameters.barCount || 96)));
    let left;
    let top;
    let right;
    let bottom;

    if (shapeId === "line_spectrum" || shapeId === "filled_spectrum") {
      left = bounds.x;
      top = bounds.y + bounds.height * (0.985 - 0.92 * VISUALIZER_SOFT_LIMIT_CEILING);
      right = bounds.x + bounds.width;
      bottom = bounds.y + bounds.height * 0.985;
    } else if (shapeId === "vertical_bars" || shapeId === "led_bars") {
      const gap = shapeId === "led_bars" ? 4 : 3;
      const minimumBarWidth = shapeId === "led_bars" ? 3 : 2;
      const drawWidth = bounds.width * 0.88;
      const barWidth = Math.max(
        minimumBarWidth,
        (drawWidth - gap * (count - 1)) / count
      );
      left = bounds.x + bounds.width * 0.06;
      right = left + (count - 1) * (barWidth + gap) + barWidth;
      top = bounds.y + bounds.height * (
        shapeId === "led_bars"
          ? 0.87 - 0.28
          : 0.87 - 0.28 * VISUALIZER_SOFT_LIMIT_CEILING
      );
      bottom = bounds.y + bounds.height * 0.87;
    } else {
      const outerRadius = 0.24 + 0.18 * VISUALIZER_SOFT_LIMIT_CEILING;
      const centerX = bounds.x + bounds.width / 2;
      const centerY = bounds.y + bounds.height / 2;
      left = centerX - outerRadius * bounds.width;
      top = centerY - outerRadius * bounds.height;
      right = centerX + outerRadius * bounds.width;
      bottom = centerY + outerRadius * bounds.height;
    }

    return {
      x: left,
      y: top,
      width: Math.max(0, right - left),
      height: Math.max(0, bottom - top)
    };
  }

  function readVisualizerHitBounds(width, height) {
    const layoutWidth = state.project.layout.width;
    const layoutHeight = state.project.layout.height;
    const paint = readVisualizerPaintBounds(layoutWidth, layoutHeight);
    const scaleX = width / layoutWidth;
    const scaleY = height / layoutHeight;
    const hitPadding = 8;
    const left = Math.max(0, paint.x * scaleX - hitPadding);
    const top = Math.max(0, paint.y * scaleY - hitPadding);
    const right = Math.min(width, (paint.x + paint.width) * scaleX + hitPadding);
    const bottom = Math.min(height, (paint.y + paint.height) * scaleY + hitPadding);
    return {
      x: left,
      y: top,
      width: Math.max(0, right - left),
      height: Math.max(0, bottom - top)
    };
  }

  function moveVisualizerBy(deltaX, deltaY) {
    const width = state.project.layout.width;
    const height = state.project.layout.height;
    const base = visualizerBoundsForSize(width, height);
    const current = readVisualizerBounds(width, height);
    const moved = clampVisualizerBounds(
      base,
      current.x + deltaX,
      current.y + deltaY,
      width,
      height
    );
    state.project.visualizer.parameters.visualizerOffsetX = moved.x - base.x;
    state.project.visualizer.parameters.visualizerOffsetY = moved.y - base.y;
  }

  function visualizerBoundsForSize(width, height) {
    const shapeId = state.project.visualizer.shapeId;
    let base;
    let max;
    if (shapeId === "wave_sieve") {
      base = { x: width*.15, y: height*.18, width: width*.7, height: height*.64 };
      max = { x: width*.02, y: height*.03, width: width*.96, height: height*.94 };
    } else if (shapeId === "scrolling_spectrogram") {
      base = { x: width * 0.12, y: height * 0.72, width: width * 0.76, height: height * 0.14 };
      max = state.media.image
        ? { x: width * 0.02, y: height * 0.65, width: width * 0.96, height: height * 0.29 }
        : { x: width * 0.02, y: height * 0.05, width: width * 0.96, height: height * 0.9 };
    } else if (shapeId === "line_spectrum" || shapeId === "filled_spectrum") {
      base = { x: width * 0.26, y: height * 0.62, width: width * 0.48, height: height * 0.14 };
      max = { x: width * 0.01, y: height * 0.03, width: width * 0.98, height: height * 0.94 };
    } else if (shapeId === "vertical_bars" || shapeId === "led_bars") {
      base = { x: width * 0.34, y: height * 0.62, width: width * 0.28, height: height * 0.16 };
      max = { x: width * 0.08, y: height * 0.30, width: width * 0.84, height: height * 0.30 };
    } else if (usesScore(shapeId)) {
      const bar = shapeId === "metal_reactor" && state.project.visualizer.parameters.reactorShape === "bar";
      const w = bar ? width : Math.min(width, height);
      const h = bar ? Math.min(height, width * 0.55) : w;
      const centered = scale => ({ x: (width - w*scale)/2, y: (height - h*scale)/2, width: w*scale, height: h*scale });
      base = centered(shapeId === "metal_reactor" ? 0.42 : 0.65);
      max = centered(1);
    } else if (shapeId === "radial_bars" || shapeId === "ring_waveform") {
      const size = Math.min(width, height) * 0.165;
      const maxSize = Math.min(width, height) * 0.92;
      base = { x: (width - size) / 2, y: (height - size) / 2, width: size, height: size };
      max = { x: (width - maxSize) / 2, y: (height - maxSize) / 2, width: maxSize, height: maxSize };
    } else {
      base = { x: width * 0.39, y: height * 0.68, width: width * 0.22, height: height * 0.12 };
      max = { x: width * 0.08, y: height * 0.34, width: width * 0.84, height: height * 0.28 };
    }
    const widthScale = visualizerSizePercent("Width") / 100;
    const heightScale = visualizerSizePercent("Height") / 100;
    return {
      x: lerp(base.x, max.x, widthScale),
      y: lerp(base.y, max.y, heightScale),
      width: lerp(base.width, max.width, widthScale),
      height: lerp(base.height, max.height, heightScale)
    };
  }

  function visualizerOffset() {
    return {
      x: Number(state.project.visualizer.parameters.visualizerOffsetX || 0),
      y: Number(state.project.visualizer.parameters.visualizerOffsetY || 0)
    };
  }

  function normalizeVisualizerValues(values) {
    return values.map((value) => clamp(
      Number(value) || 0,
      VISUALIZER_MIN_LEVEL,
      VISUALIZER_INTERNAL_CEILING
    ));
  }

  function applySpatialSmoothing(values, amount) {
    const blend = clamp(amount, 0, 1) * 0.5;
    if (blend <= 0 || values.length < 3) return values;
    return values.map((value, index) => {
      const previous = values[Math.max(0, index - 1)];
      const next = values[Math.min(values.length - 1, index + 1)];
      return value * (1 - blend) + ((previous + next) / 2) * blend;
    });
  }

  function buildLogBandEdges(
    sampleCount,
    bandCount,
    sampleRate,
    lowCutHz = VISUALIZER_LOW_HZ,
    highCutHz = VISUALIZER_HIGH_HZ
  ) {
    const nyquistHz = sampleRate / 2;
    const highHz = clamp(highCutHz, lowCutHz * 1.5, nyquistHz);
    const safeLowHz = Math.max(1, Math.min(lowCutHz, highHz - 1));
    const logLow = Math.log(safeLowHz);
    const logHigh = Math.log(highHz);
    const edges = Array.from({ length: bandCount + 1 }, (_, index) => {
      const t = index / bandCount;
      const hz = Math.exp(logLow + (logHigh - logLow) * t);
      return clamp(Math.round(hz / nyquistHz * sampleCount), 0, sampleCount);
    });
    for (let index = 1; index < edges.length; index += 1) {
      edges[index] = Math.max(edges[index - 1], edges[index]);
    }
    return edges;
  }

  function readBandRange(edges, index, sampleCount) {
    const maxStart = Math.max(0, sampleCount - 1);
    const start = clamp(edges[index], 0, maxStart);
    const next = clamp(edges[index + 1], 0, sampleCount);
    const end = Math.min(sampleCount, Math.max(start + 1, next));
    return { start, end };
  }

  function clampImageTransform(transform, image, layout) {
    const zoom = clamp(Number.isFinite(transform.zoom) ? transform.zoom : 0.3, 0.3, 3);
    if (!image || image.naturalWidth <= 0 || image.naturalHeight <= 0) {
      return { zoom, offsetX: 0, offsetY: 0 };
    }
    const baseScale = Math.max(layout.width / image.naturalWidth, layout.height / image.naturalHeight);
    const scaledWidth = image.naturalWidth * baseScale * zoom;
    const scaledHeight = image.naturalHeight * baseScale * zoom;
    const maxOffsetX = Math.max(0, (scaledWidth - layout.width) / 2);
    const maxOffsetY = Math.max(0, (scaledHeight - layout.height) / 2);
    return {
      zoom,
      offsetX: clamp(transform.offsetX, -maxOffsetX, maxOffsetX),
      offsetY: clamp(transform.offsetY, -maxOffsetY, maxOffsetY)
    };
  }

  function onCanvasPointerDown(event) {
    const rect = els.previewCanvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    if (state.project.watermark.enabled && state.assets.watermark && state.media.watermark) {
      const watermarkBounds = readWatermarkBounds(rect.width, rect.height);
      if (
        x >= watermarkBounds.x &&
        x <= watermarkBounds.x + watermarkBounds.width &&
        y >= watermarkBounds.y &&
        y <= watermarkBounds.y + watermarkBounds.height
      ) {
        state.drag = { kind: "watermark", pointerId: event.pointerId, x: event.clientX, y: event.clientY };
        els.previewCanvas.classList.add("is-dragging");
        els.previewCanvas.setPointerCapture(event.pointerId);
        return;
      }
    }
    const bounds = state.project.visualizer.shapeId === "none" ? null : readVisualizerHitBounds(rect.width, rect.height);
    const insideVisualizer = bounds && x >= bounds.x && x <= bounds.x + bounds.width && y >= bounds.y && y <= bounds.y + bounds.height;
    if (insideVisualizer) {
      state.drag = { kind: "visualizer", pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    } else if (state.assets.image) {
      state.drag = { kind: "image", pointerId: event.pointerId, x: event.clientX, y: event.clientY };
    } else {
      return;
    }
    els.previewCanvas.classList.add("is-dragging");
    els.previewCanvas.setPointerCapture(event.pointerId);
  }

  function onCanvasPointerMove(event) {
    if (!state.drag || state.drag.pointerId !== event.pointerId) return;
    const rect = els.previewCanvas.getBoundingClientRect();
    const deltaX = (event.clientX - state.drag.x) * state.project.layout.width / rect.width;
    const deltaY = (event.clientY - state.drag.y) * state.project.layout.height / rect.height;
    state.drag.x = event.clientX;
    state.drag.y = event.clientY;

    if (state.drag.kind === "image") {
      if (!state.media.image) return;
      const next = clampImageTransform({
        zoom: imageZoomValue(),
        offsetX: state.project.imageTransform.offsetX + deltaX,
        offsetY: state.project.imageTransform.offsetY + deltaY
      }, state.media.image, state.project.layout);
      state.project.imageTransform = next;
      syncFormFromState();
      drawPreview();
      return;
    }

    if (state.drag.kind === "watermark") {
      const next = clampWatermarkPosition({
        positionX: Number(state.project.watermark.positionX ?? 0.84) + deltaX / state.project.layout.width,
        positionY: Number(state.project.watermark.positionY ?? 0.84) + deltaY / state.project.layout.height
      });
      state.project.watermark.positionX = next.positionX;
      state.project.watermark.positionY = next.positionY;
      drawPreview();
      return;
    }

    moveVisualizerBy(deltaX, deltaY);
    drawPreview();
  }

  function onCanvasPointerUp(event) {
    if (!state.drag || state.drag.pointerId !== event.pointerId) return;
    state.drag = null;
    els.previewCanvas.classList.remove("is-dragging");
    els.previewCanvas.releasePointerCapture(event.pointerId);
  }

  function onCanvasKeyDown(event) {
    if (state.project.visualizer.shapeId === "none") return;
    const step = event.shiftKey ? 24 : 12;
    if (event.key === "ArrowLeft") {
      moveVisualizerBy(-step, 0);
      drawPreview();
      event.preventDefault();
    } else if (event.key === "ArrowRight") {
      moveVisualizerBy(step, 0);
      drawPreview();
      event.preventDefault();
    } else if (event.key === "ArrowUp") {
      moveVisualizerBy(0, -step);
      drawPreview();
      event.preventDefault();
    } else if (event.key === "ArrowDown") {
      moveVisualizerBy(0, step);
      drawPreview();
      event.preventDefault();
    }
  }

  function saveProjectToFile() {
    const exportProject = {
      ...state.project,
      assets: {
        image: state.assets.image,
        audio: state.assets.audio,
        watermark: state.assets.watermark
      }
    };
    const blob = new Blob([JSON.stringify(exportProject, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${sanitizeOutputName(state.project.name || "banana-visualizer-project")}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatus(t("projectExported"));
  }

  async function loadProjectFromFile(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    const text = await file.text();
    const parsed = JSON.parse(text);
    const loadedProject = {
      ...defaultProject(),
      ...parsed,
      watermark: {
        ...defaultProject().watermark,
        ...(parsed.watermark || {})
      },
      export: {
        ...defaultProject().export,
        ...(parsed.export || {})
      },
      projectId: crypto.randomUUID(),
      assets: {}
    };
    if (typeof loadedProject.watermark.position === "string") {
      const legacy = loadedProject.watermark.position;
      loadedProject.watermark.positionX = legacy.endsWith("right") ? 0.84 : 0.08;
      loadedProject.watermark.positionY = legacy.startsWith("bottom") ? 0.84 : 0.08;
    }
    if (!Number.isFinite(loadedProject.watermark.positionX)) loadedProject.watermark.positionX = 0.84;
    if (!Number.isFinite(loadedProject.watermark.positionY)) loadedProject.watermark.positionY = 0.84;
    delete loadedProject.watermark.position;
    const parameters = loadedProject.visualizer.parameters;
    Harmonics.validate(parameters);
    for (const [key,,,max] of calabiFields) {
      if (Number.isFinite(parameters[key])) parameters[key] = clamp(Math.round(parameters[key]),0,max);
      else delete parameters[key];
    }
    for (const key of ["blackHoleInclination", "whiteHoleInclination", "solInclination", "blackHoleInclinationY", "whiteHoleInclinationY", "solInclinationY"]) {
      if (Number.isFinite(parameters[key])) parameters[key] = clamp(Math.round(parameters[key]), 0, 180);
      else delete parameters[key];
    }
    parameters.reactorInward = Number.isFinite(parameters.reactorInward)
      ? clamp(Math.round(parameters.reactorInward), 0, 100) : 0;
    if (!reactorShapes.some(([id]) => id === parameters.reactorShape)) parameters.reactorShape = "circle";
    for (const group of ["reactor", "whiteHole", "sol", "pendulum"]) {
      const settings = parameters[group];
      if (settings == null) continue;
      parameters[group] = {};
      if (group !== "pendulum") {
        if (settings.cycle === true) parameters[group].cycle = true;
        if (Number.isFinite(settings.cycleSeconds)) parameters[group].cycleSeconds = clamp(Math.round(settings.cycleSeconds),1,600);
      }
      const fields = group === "pendulum" ? pendulumFields : group === "sol" ? solFields : group === "reactor" ? blackHoleFields : holeFields;
      for (const [key,,,max,min=0] of fields) {
        const value = settings[key];
        if (max === "color") {
          if (typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value)) parameters[group][key] = value;
        } else if (Number.isFinite(value)) parameters[group][key] = clamp(Math.round(value), min, max);
      }
    }
    stopPreview();
    state.previewElapsed = 0;
    delete loadedProject.export.speed;
    loadedProject.timeline.rangeEnabled = loadedProject.timeline.rangeEnabled === true;
    if (typeof loadedProject.timeline.range !== "string") loadedProject.timeline.range = "";
    state.project = loadedProject;
    state.assets.image = null;
    state.assets.audio = null;
    state.assets.watermark = null;
    revokeAsset("image");
    revokeAsset("audio");
    revokeAsset("watermark");
    els.audioElement.removeAttribute("src");
    els.audioElement.load();
    syncFormFromState();
    renderStaticState();
    drawPreview();
    setStatus(t("projectLoaded"));
  }

  function resetProject() {
    stopPreview();
    state.previewElapsed = 0;
    clearResult();
    revokeAsset("image");
    revokeAsset("audio");
    revokeAsset("watermark");
    els.audioElement.removeAttribute("src");
    els.audioElement.load();
    state.project = defaultProject();
    state.assets.image = null;
    state.assets.audio = null;
    state.assets.watermark = null;
    syncFormFromState();
    renderStaticState();
    drawPreview();
    setStatus(t("projectReset"));
  }

  function updatePlaybackText() {
    const duration = state.assets.audio ? els.audioElement.duration : safeDuration();
    const ready = Number.isFinite(duration) && duration > 0;
    const current = ready ? Math.min(duration, state.assets.audio ? els.audioElement.currentTime : state.previewElapsed) : 0;
    const seek = els.previewSeek;
    seek.disabled = state.isRendering || !ready;
    if (ready && Number(seek.max) !== duration) seek.max = String(duration);
    seek.value = String(current);
    const text = `${formatTime(current)} / ${ready ? formatTime(duration) : "--:--"}`;
    if (seek.getAttribute("aria-valuetext") !== text) {
      els.previewTime.textContent = text;
      els.playbackText.textContent = text;
      seek.setAttribute("aria-valuetext", text);
    }
  }

  function sanitizeOutputName(value) {
    const next = String(value || "").trim().replace(/[<>:\"/\\\\|?*]+/g, "-");
    return next || "banana-visualizer-output.webm";
  }

  function outputNameForAudioFile(fileName) {
    const sourceName = String(fileName || "").trim();
    const baseName = sourceName.replace(/\.[^.]+$/, "").trim() || "banana-visualizer-output";
    return sanitizeOutputName(`${baseName} Visualizer.webm`);
  }

  function pickMimeType() {
    const candidates = [
      "video/webm;codecs=vp9,opus",
      "video/webm;codecs=vp8,opus",
      "video/webm"
    ];
    return candidates.find((candidate) => MediaRecorder.isTypeSupported(candidate)) || "";
  }

  function readStoredWidth(key, fallback, min, max) {
    const parsed = Number(window.localStorage.getItem(key));
    if (!Number.isFinite(parsed)) return fallback;
    return clamp(parsed, min, max);
  }

  function readStoredAudioSettings() {
    const fallback = { volume: 1, muted: false };
    try {
      const parsed = JSON.parse(window.localStorage.getItem(AUDIO_SETTINGS_STORAGE_KEY) || "null");
      if (!parsed || typeof parsed !== "object") return fallback;
      const volume = Number(parsed.volume);
      return {
        volume: Number.isFinite(volume) ? clamp(volume, 0, 1) : fallback.volume,
        muted: parsed.muted === true
      };
    } catch {
      return fallback;
    }
  }

  function persistAudioSettings() {
    window.localStorage.setItem(AUDIO_SETTINGS_STORAGE_KEY, JSON.stringify(state.audioSettings));
  }

  function roundEven(value) {
    return Math.max(2, Math.round(value / 2) * 2);
  }

  function lerp(start, end, value) {
    return start + (end - start) * value;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
    const units = ["B", "KB", "MB", "GB"];
    const power = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    const size = bytes / 1024 ** power;
    return `${size.toFixed(size >= 10 || power === 0 ? 0 : 1)} ${units[power]}`;
  }

  function formatTime(seconds) {
    const total = Math.max(0, Math.floor(seconds));
    const minutes = Math.floor(total / 60);
    const remainder = total % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = url;
    });
  }

  async function loadGif(file) {
    if (!window.ImageDecoder || !await ImageDecoder.isTypeSupported("image/gif")) {
      throw new Error(t("gifUnsupported"));
    }
    const decoder = new ImageDecoder({ data: await file.arrayBuffer(), type: "image/gif" });
    try {
      await decoder.tracks.ready;
      const frameCount = decoder.tracks.selectedTrack?.frameCount || 0;
      if (!frameCount) throw new Error(t("gifInvalid"));
      const ends = [];
      let duration = 0;
      let naturalWidth = 0;
      let naturalHeight = 0;
      for (let index = 0; index < frameCount; index += 1) {
        const { image } = await decoder.decode({ frameIndex: index, completeFramesOnly: true });
        if (index === 0) {
          naturalWidth = image.displayWidth;
          naturalHeight = image.displayHeight;
        }
        duration += Math.max(0.02, (image.duration || 100000) / 1000000);
        ends.push(duration);
        image.close();
      }
      let cachedIndex = -1;
      let cachedFrame = null;
      let pending = Promise.resolve();
      return {
        isGif: true,
        naturalWidth,
        naturalHeight,
        frameAt(time) {
          const position = ((time % duration) + duration) % duration;
          const index = ends.findIndex((end) => position < end);
          pending = pending.then(async () => {
            if (index !== cachedIndex) {
              const { image } = await decoder.decode({ frameIndex: index, completeFramesOnly: true });
              cachedFrame?.close();
              cachedFrame = image;
              cachedIndex = index;
            }
            return cachedFrame;
          });
          return pending;
        },
        close() {
          cachedFrame?.close();
          decoder.close();
        }
      };
    } catch (error) {
      decoder.close();
      throw error;
    }
  }
})();
