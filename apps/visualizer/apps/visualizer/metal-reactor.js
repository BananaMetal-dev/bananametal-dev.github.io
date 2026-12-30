/* A time-indexed score keeps seeks, preview and offline frames deterministic. */
const MetalReactor = (() => {
  "use strict";
  const hz = 60, bands = 36, stride = bands * 2 + 5;
  const tau = Math.PI * 2;
  const unit = x => Math.min(1, Math.max(0, x));
  const cache = new WeakMap();

  function prepare(file, fft) {
    if (!cache.has(file)) {
      cache.set(file, analyze(file, fft).catch(error => {
        console.warn("Metal Reactor analysis unavailable", error.name);
        return null;
      }));
    }
    return cache.get(file);
  }

  async function analyze(file, fft) {
    const audio = await new OfflineAudioContext(2, 1, 24000).decodeAudioData(await file.arrayBuffer());
    const channels = [audio.getChannelData(0), audio.getChannelData(audio.numberOfChannels > 1 ? 1 : 0)];
    const frames = Math.ceil(audio.duration * hz);
    const data = new Float32Array(frames * stride);
    const pitches = new Float32Array(Math.ceil(frames/4)*12);
    const pitchRe = new Float32Array(4096), pitchIm = new Float32Array(4096);
    const windowPitch = Float32Array.from(pitchRe, (_,i)=>.5-.5*Math.cos(tau*i/4096));
    const n = 1024;
    const win = Float32Array.from({length:n}, (_, i) => 0.5 - 0.5 * Math.cos(tau * i / n));
    const re = new Float32Array(n), im = new Float32Array(n);
    const leftRe=new Float32Array(160), leftIm=new Float32Array(160);
    const stretch=new Float32Array(frames);
    let baseline=0, articulation=0, displacement=0, speed=0;
    const edges = Array.from({length:bands+1}, (_, i) =>
      Math.min(n/2, Math.max(i+1, Math.round(40 * 270 ** (i / bands) * n / audio.sampleRate))));
    const mean = new Float32Array(2 * bands);
    const velocity = new Float32Array(2 * bands);
    let slow = 0, lastKick = -12, deadline = performance.now() + 12;
    for (let f = 0; f < frames; f++) {
      const p = f * stride, start = Math.round(f * audio.sampleRate / hz) - n/2;
      // Resolve pitch classes from local spectral peaks at 15 Hz, independent of display FPS.
      if (f%4===0) {
        const offset = f/4*12;
        for (let j=0;j<4096;j++) {
          const k=start+n/2+j-2048;
          pitchRe[j]=((channels[0][k]||0)+(channels[1][k]||0))*.5*windowPitch[j];
        }
        pitchIm.fill(0);
        fft(pitchRe,pitchIm);
        for (let j=10;j<=360;j++) pitchRe[j]=Math.hypot(pitchRe[j],pitchIm[j]);
        for (let j=11;j<360;j++) {
          const a=pitchRe[j-1], b=pitchRe[j], c=pitchRe[j+1];
          if (b<1 || b<=a || b<=c) continue;
          const frequency=(j+.5*(a-c)/(a-2*b+c))*audio.sampleRate/4096;
          const note=Math.round(69+12*Math.log2(frequency/440))%12;
          pitches[offset+note]=Math.max(pitches[offset+note],b);
        }
        const peak=Math.max(12,...pitches.subarray(offset,offset+12));
        for (let j=0;j<12;j++) pitches[offset+j]/=peak;
      }
      let bass = 0, attack = 0, mid = 0, air = 0;
      for (let side = 0; side < 2; side++) {
        const samples = channels[side];
        if (side === 0 || audio.numberOfChannels > 1) {
          for (let j = 0; j < n; j++) re[j] = (samples[start+j] || 0) * win[j];
          im.fill(0);
          fft(re, im);
        }
        if (side===0) {
          leftRe.set(re.subarray(0,160));
          leftIm.set(im.subarray(0,160));
        }
        for (let b = 0; b < bands; b++) {
          let power = 0;
          for (let k = edges[b]; k < edges[b+1]; k++) power += re[k] ** 2 + im[k] ** 2;
          const i = side * bands + b;
          const level = Math.sqrt(power) * 4 / n;
          const relative = level / (0.008 + mean[i]);
          const target = unit(level * 14) * 0.35 + unit(relative * 0.47) * 0.65;
          mean[i] += (level - mean[i]) * (f < 10 ? 0.25 : 0.045);
          const prev = f ? data[p-stride+5+i] : 0;
          velocity[i] = 0.56 * velocity[i] + (target - prev) * 0.32;
          data[p+5+i] = unit(prev + velocity[i]);
          if (b < 5) {
            bass += target / 10;
            attack += Math.max(0, target - prev) / 10;
          } else if (b < 26) mid += target / 42;
          else air += target / 20;
        }
      }
      // Estimate syllables from centered vowel energy and upper harmonics.
      // Suppress wide accompaniment, isolated bass hits and broadband noise.
      let body=0, presence=0, lateral=0, floor=0, peaks=0, last=0, prior=0;
      for(let k=1;k<160;k++){
        const center=(leftRe[k]+re[k])**2+(leftIm[k]+im[k])**2;
        if(k<7) floor+=center;
        else {
          if(k<42) body+=center;
          else presence+=center;
          lateral+=(leftRe[k]-re[k])**2+(leftIm[k]-im[k])**2;
          if(k>8 && last>prior && last>=center) peaks+=last;
        }
        prior=last;
        last=center;
      }
      const total=body+presence;
      const focus=total/(total+2*lateral+.18*floor+1);
      const tone=unit((peaks/(total+1)-.29)*3.6);
      const level=Math.sqrt(Math.min(body,12*presence))/n;
      const voice=focus*tone*unit((level-.001)*26);
      const onset=Math.max(0,voice-baseline);
      baseline+=(voice-baseline)*.075;
      articulation=Math.max(onset,articulation*.78);
      // Damped spring at a fixed 60 Hz. No previous rendered frame is needed on seek.
      const pull=unit(.55*voice+1.45*articulation);
      speed+=.115*(pull-displacement)-.48*speed;
      displacement+=speed;
      stretch[f]=unit(displacement);
      const energy = bass * 0.35 + mid * 0.45 + air * 0.2;
      slow += (energy - slow) * (f < 30 ? 0.1 : 0.009);
      data[p] = bass;
      data[p+1] = mid;
      data[p+2] = air;
      if (attack > 0.08 && f-lastKick >= 5) {
        data[p+3] = unit(attack * 4);
        lastKick = f;
      }
      data[p+4] = unit((energy - slow) * 3 + energy * 0.8);
      if (performance.now() > deadline) {
        await new Promise(resolve => setTimeout(resolve, 0));
        deadline = performance.now() + 12;
      }
    }
    // Wind in before a sustained rise, then open out on the downbeat.
    let future = 0;
    for (let f = frames-1; f >= 0; f--) {
      const p = f * stride + 4;
      future += (data[p] - future) * 0.075;
      data[p] -= Math.max(0, future - data[p] - 0.14) * 0.8;
    }
    return { data, frames, pitches, stretch };
  }

  // Half contours run from the lower centre to the crown. Sample by distance
  // once so bars do not bunch up at the heart's notch or polygon corners.
  const outlines = {
    heart: "M0 0.96 C0.22 0.65 1 0.16 1 -0.34 C1 -0.98 0.33 -1.14 0 -0.58",
    square: "M0 1 H1 V-1 H0",
    triangle: "M0 0.86 H1 L0 -0.98"
  };
  const contours = new Map();
  function contour(shape) {
    if (!contours.has(shape)) {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", outlines[shape]);
      const length = path.getTotalLength();
      contours.set(shape, Array.from({length:385}, (_,i) => path.getPointAtLength(length*i/384)));
    }
    return contours.get(shape);
  }

  function diskOrientation({x, y}) {
    const xRadians = x*Math.PI/180, yRadians = y*Math.PI/180;
    const cx = Math.cos(xRadians), sx = Math.sin(xRadians);
    const cy = Math.cos(yRadians), sy = Math.sin(yRadians);
    // Rotate about X, then Y. The near half starts where the rotated orbit crosses z=0.
    const nearStart = Math.abs(sy)+Math.abs(sx*cy) < 1e-10 ? 0 : Math.atan2(sy,sx*cy);
    return {
      cx, sx, cy, sy, nearStart,
      isNear: angle => Math.sin(angle-nearStart)>0
    };
  }

  // Artistic frame dragging. Evaluate every orbit from the playback clock so
  // offline rendering and seeking do not depend on previous canvas frames.
  function drawBlackHole(ctx, time, count, read, kick, cold, hot, white, style, inclination) {
    const {glow=100, sparks=100, bars=100, pulse=100, trails=3, spin=100} = style;
    const t = time*spin/100;
    const beat = (kick*0.7+read(0)*0.55)*pulse/100;
    const horizon = (86+beat*12)*coreScale(style);
    const {cx,sx,cy,sy,nearStart,isNear} = inclination;
    function orbit(a,r,bend,lift) {
      const along = r*Math.sin(a);
      const lens = bend*Math.sin(a-nearStart);
      return [r*Math.cos(a)*cy+along*sx*sy-lens*sy*cx, along*cx+lens*sx+lift];
    }
    const light = glow/100;
    const ink = (color,width,opacity) => {
      ctx.lineWidth = width;
      ctx.strokeStyle = color;
      ctx.globalAlpha = unit(opacity);
      ctx.stroke();
    };
    function ring(radius,width,alpha,color) {
      ctx.beginPath();
      ctx.arc(0,0,radius,0,tau);
      ink(color,width,alpha);
    }
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const haze = ctx.createRadialGradient(0,0,0,0,0,498);
    haze.addColorStop(0,"#010109");
    haze.addColorStop(0.55,"#02030cdc");
    haze.addColorStop(1,"#02030c00");
    ctx.fillStyle = haze;
    ctx.fillRect(-500,-500,1000,1000);
    ctx.globalCompositeOperation = "lighter";
    // A radius-dependent angular displacement bends both families of grid lines.
    const lines = Math.round(8+count/10);
    const twist = bars/100*(4.6+beat*1.9+0.42*Math.sin(t*1.8));
    for (let j=-lines;bars>0 && j<=lines;j++) {
      const y = 490*j/(lines+1), extent = Math.sqrt(490**2-y*y);
      for (let axis=0;axis<2;axis++) {
        ctx.beginPath();
        for (let k=0;k<=152;k++) {
          const x = extent*(k/76-1);
          const w = 1-Math.hypot(x,y)/490;
          const a = twist*w*w + axis*Math.PI/2;
          ctx.lineTo(x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a));
        }
        const special = Math.abs(j)===Math.round(lines*0.31);
        ink(special && axis ? hot : cold,special ? 2.2 : 1.2,
          (special ? 0.69 : 0.36)*(1-(j/(lines+1))**2));
      }
    }
    for (let i=0;i<trails;i++) {
      ctx.beginPath();
      for (let k=0;k<=128;k++) {
        const u = k/128, a = tau*i/trails+t*0.7+twist*(1-u)**2;
        const radius = horizon+u*356;
        ctx.lineTo(radius*Math.cos(a),radius*Math.sin(a));
      }
      ink(i%2 ? hot : cold,7,0.08*light);
      ink(i%2 ? hot : cold,1.5,0.52);
    }
    // Split projected orbits at the line of nodes. Back arcs disappear
    // behind the shadow while the near side crosses in front of it.
    ctx.rotate(-0.09+0.055*Math.sin(t*0.6));
    function disk(front) {
      const first = nearStart+(front ? 0 : Math.PI);
      for (let i=0;i<78;i++) {
        const u = i/78, radius = horizon*1.34+u*296;
        const energy = read(5+Math.floor(u*bands)+(front ? 0 : bands));
        const phase = t*3.7*(1.2-u)**1.5 + i*0.57;
        const color = (i%9===0 || u<0.12) ? white : i%5<2 ? hot : cold;
        ctx.beginPath();
        for (let k=0;k<=96;k++) {
          const a = first+Math.PI*k/96;
          const wave = Math.sin(3*a-phase)*energy*(4+9*u);
          const r = radius+wave;
          const bend = front ? 0 : (1-u)**3*horizon*0.94;
          ctx.lineTo(...orbit(a,r,bend,wave*0.44));
        }
        const alpha = (1-u)**0.8*(0.10+energy*0.48)*(0.72+0.27*Math.sin(i*14));
        ink(color,7+energy*5,alpha*light*0.33);
        ink(color,1.1+energy,alpha);
      }
      for (let i=0;i<Math.round(sparks*6);i++) {
        const u = (i*0.618034)%1;
        const radius = horizon*1.38+u*304;
        const a = ((i*13.735+t*2.8/(0.6+u)**1.5)%tau+tau)%tau;
        if (isNear(a)!==front) continue;
        const air = read(2,i%8);
        const bend = front ? 0 : (1-u)**3*horizon*0.94;
        const lift = Math.sin(813*i)*(6+air*40)*(0.6+u);
        ctx.beginPath();
        const end = a+0.004+air*0.035;
        ctx.moveTo(...orbit(a,radius,bend,lift));
        ctx.lineTo(...orbit(end,radius,bend,lift));
        ink(i%3 ? cold : hot,1+i%3,0.25+air);
      }
    }
    // The disk normal after the same X/Y rotations is (cx*sy, -sx, cx*cy).
    // Sample earlier beats farther along the jet to propagate light outwards.
    function bipolarJets() {
      const gain = (style.jet ?? 100)/100;
      const projection = Math.hypot(cx*sy,sx);
      if (!gain || projection < 0.001) return;
      const power = unit(read(0)*0.78+kick*0.85);
      const length = (485-horizon)*projection;
      const points = [];
      for (let j=0;j<=64;j++) {
        const u = j/64;
        const age = Math.round(u*24);
        let burst = 0;
        for (let k=0;k<8;k++) burst = Math.max(burst,read(3,age+k)*(1-k/8));
        const energy = unit(read(0,age)*0.8+burst);
        const width = (5+u*14+4*Math.sin(u*12-time*6))*(0.7+energy*0.65);
        const alpha = gain*projection*(0.17+energy*0.74+power*0.18)*(1-u**2);
        points.push({x:horizon+u*length,width,alpha,burst});
      }
      ctx.save();
      ctx.rotate(Math.atan2(-sx,cx*sy));
      for (let side=0;side<2;side++) {
        for (const [scale,opacity,color] of [[2.6,0.10*light,cold],[1,0.34,cold],[0.24,0.88,white]]) {
          for (let j=1;j<points.length;j++) {
            const a=points[j-1], b=points[j];
            ctx.beginPath();
            ctx.moveTo(a.x,-scale*a.width);
            ctx.lineTo(b.x+0.4,-scale*b.width);
            ctx.lineTo(b.x+0.4,scale*b.width);
            ctx.lineTo(a.x,scale*a.width);
            ctx.fillStyle=color;
            ctx.globalAlpha=unit(a.alpha*opacity);
            ctx.fill();
          }
        }
        for (let i=0;i<72;i++) {
          const u=(i*0.618034+time*(0.64+0.41*Math.sin(i*47)))%1;
          const p=points[Math.floor(u*64)];
          const y=Math.sin(i*27+u*9)*p.width*(0.4+(i%7)/5);
          ctx.beginPath();
          ctx.moveTo(p.x,y);
          ctx.lineTo(p.x+projection*(4+12*p.burst),y*1.06);
          ink(i%4 ? cold : hot,1.1+p.burst,p.alpha*(0.6+p.burst)*sparks/100);
        }
        ctx.rotate(Math.PI);
      }
      ctx.restore();
    }
    disk(false);
    bipolarJets();
    for (let i=1;i<=12;i++) ring(horizon+4,8*i,light*0.15/i**0.6,hot);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#010106";
    ctx.beginPath();
    ctx.arc(0,0,horizon,0,tau);
    ctx.fill();
    ctx.globalCompositeOperation = "lighter";
    ring(horizon+4,5,0.82,hot);
    ring(horizon+2,1.8,0.95,white);
    disk(true);
    return horizon;
  }

  function drawWhiteHole(ctx, time, count, read, kick, cold, hot, style, inclination) {
    const {glow=100, sparks=100, bars=100, pulse=100, trails=3, spin=100} = style;
    const phase = time*spin/100;
    const power = pulse/100;
    const beat = power*(kick*0.75+read(0)*0.45);
    const core = (77+beat*12)*coreScale(style);
    const {cx,sx,cy,sy,nearStart,isNear} = inclination;
    const light = glow/100;
    const frame = Math.floor(time*hz);
    ctx.rotate(-0.19+0.075*Math.sin(phase*0.39));
    ctx.globalCompositeOperation = "lighter";
    function halo(x,y,size,color,alpha) {
      const g = ctx.createRadialGradient(x,y,0,x,y,size);
      g.addColorStop(0,color);
      g.addColorStop(0.34,color+"60");
      g.addColorStop(1,color+"00");
      ctx.fillStyle = g;
      ctx.globalAlpha = unit(alpha);
      ctx.fillRect(x-size,y-size,2*size,2*size);
    }
    function stroke(color,width,alpha) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.globalAlpha = unit(alpha);
      ctx.stroke();
    }
    function face(a,b,c,d,color,alpha) {
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.lineTo(...c);
      ctx.lineTo(...d);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = unit(alpha);
      ctx.fill();
    }
    // Project a tilted disk. Positive z is toward the viewer.
    function project(x,y,z) {
      const scale = 1500/(1500-z);
      return [x*scale,y*scale];
    }
    function orbit(a,r,h=0) {
      const across = Math.cos(a)*r;
      const along = Math.sin(a)*r;
      const depth = along*sx+h*cx;
      return project(across*cy+depth*sy,along*cx-h*sx,depth*cy-across*sy);
    }
    function disk(front) {
      const start = nearStart+(front ? 0 : Math.PI);
      for (let i=0;i<32+trails*6;i++) {
        const u = i/(32+trails*6);
        const radius = core+(384-core)*u;
        const offset = phase*2.3/(1+4*u)+i*2.4;
        ctx.beginPath();
        for (let j=0;j<=88;j++) {
          const a = start+Math.PI*j/88;
          ctx.lineTo(...orbit(a,radius,Math.sin(3*a-offset)*read(1)*9));
        }
        stroke(i%8 ? cold : hot,1+1.5*(1-u),0.13+0.17*(1-u)**2);
        if (i%3===0) stroke(cold,12,0.045*light);
      }
      for (let i=0;i<trails;i++) {
        const radius = core+80+212*(i+1)/(trails+1);
        const head = phase*2.5/(1+i*0.45)+i*2.4;
        for (let k=0;k<16;k++) {
          const a = head-k*0.08;
          if (isNear(a)!==front) continue;
          ctx.beginPath();
          ctx.moveTo(...orbit(a,radius));
          ctx.lineTo(...orbit(a-0.08,radius));
          stroke(i%2 ? hot : cold,2.6,(1-k/16)*0.85);
        }
      }
      for (let i=0;bars && i<count;i++) {
        const a = (i+0.5)*tau/count+phase*0.19;
        if (isNear(a)!==front) continue;
        const bin = Math.min(bands-1,Math.floor(Math.acos(Math.cos(i*tau/count))*bands/Math.PI));
        const index = 5+bin+(i<count/2 ? 0 : bands);
        const signal = read(index);
        const attack = Math.max(0,signal-read(index,4));
        const tip = core+Math.min(424-core,(10+285*signal**1.15+80*attack+32*beat)*bars/100);
        const half = 2.15/count, height = 3+signal*12;
        const a0 = orbit(a-half,core), a1 = orbit(a+half,core);
        const b0 = orbit(a-half,tip), b1 = orbit(a+half,tip);
        const c0 = orbit(a-half,tip,height), c1 = orbit(a+half,tip,height);
        const side = Math.cos(a)>0 ? -half : half;
        ctx.globalCompositeOperation = "source-over";
        face(orbit(a+side,core,height),side<0 ? c0:c1,side<0 ? b0:b1,side<0 ? a0:a1,"#081322",0.85);
        face(orbit(a-half,core,height),orbit(a+half,core,height),c1,c0,cold,0.56+0.42*signal);
        ctx.globalCompositeOperation = "lighter";
        face(b0,b1,c1,c0,signal>0.64 ? hot : "#ffffff",0.5+signal*0.5);
        ctx.beginPath();
        ctx.moveTo(...c0);
        ctx.lineTo(...c1);
        stroke(hot,3,0.9);
        stroke(hot,10,0.27*light);
      }
    }
    // Rebuild each emission from its birth frame, so scrubbing and export
    // reproduce the same spherical trajectories even at different FPS.
    function particles(front) {
      for (let age=0; sparks && age<70; age++) {
        const born = frame-age;
        const energy = Math.sqrt(read(2,age))+read(3,age)*power+0.32*read(1,age);
        const amount = Math.floor(sparks/100*Math.min(28,energy*19));
        for (let j=0;j<amount;j++) {
          const seed = born*67+j;
          const z = 2*((seed*0.754877666%1+1)%1)-1;
          if ((z>0)!==front) continue;
          const spark = seed%3===0;
          const life = age/(spark ? 23 : 69);
          if (life>=1) continue;
          const azimuth = seed*2.399963+born*spin*0.00014;
          const plane = Math.sqrt(1-z*z);
          const x = plane*Math.cos(azimuth), y = plane*Math.sin(azimuth);
          const travel = Math.min(352,170+70*Math.sin(seed*17)+power*(90+95*energy));
          const origin = 77+power*(read(3,age)*9+read(0,age)*5.4);
          const r = origin*coreScale(style)+travel*life;
          const [px,py] = project(x*r,y*r,z*r);
          const opacity = (1-life**2)*unit(energy*1.8)*(front ? 1 : 0.64);
          const size = (front ? 2.5 : 1.25)*(1+0.4*Math.cos(seed*35+age*0.55));
          const color = spark || seed%3===0 ? hot : cold;
          ctx.beginPath();
          if (spark) {
            const tail = Math.max(origin,r-(15+64*energy)*power);
            ctx.moveTo(...project(x*tail,y*tail,z*tail));
            ctx.lineTo(px,py);
            stroke(color,size+1,opacity);
            stroke(color,size*4,opacity*0.24*light);
            stroke("#ffffff",0.9,opacity*0.84);
          } else {
            ctx.arc(px,py,size,0,tau);
            ctx.fillStyle = color;
            ctx.globalAlpha = opacity;
            ctx.fill();
            if (size>2.6 && light) halo(px,py,size*4,color,opacity*light);
          }
        }
      }
    }
    halo(0,0,410,cold,0.54*light);
    particles(false);
    disk(false);
    halo(0,0,core*2.1,hot,light);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0,0,core,0,tau);
    ctx.fill();
    ctx.globalCompositeOperation = "lighter";
    stroke("#ffffff",9,0.65*light);
    stroke(cold,30,0.4*light);
    disk(true);
    particles(true);
    return core;
  }

  // Stereo frequency bands in planet order, from Mercury to Neptune.
  const instrumentBands = [
    [32,36], // hi-hat
    [28,32], // cymbals
    [19,23], // vocals
    [23,28], // lead guitar
    [0,3],   // kick
    [3,6],   // bass
    [6,11],  // snare body
    [11,19]  // keyboards
  ];

  function instrumentLevel(read, planet, age) {
    const [first,end] = instrumentBands[planet];
    let peak = 0;
    for (let i=first; i<end; i++) {
      peak = Math.max(peak,read(5+i,age),read(5+bands+i,age));
    }
    return peak;
  }

  // Inner to outer. The last column indexes the same stereo bands used by Sol.
  const voices = [
    ["kick","キック","Kick","#ffb354",4],
    ["bass","ベース","Bass","#ff7359",5],
    ["snare","スネア","Snare","#ff69aa",6],
    ["keys","鍵盤","Keys","#bb8aff",7],
    ["vocal","ボーカル","Vocals","#829aff",2],
    ["guitar","ギター","Guitar","#48dfff",3],
    ["cymbal","シンバル","Cymbals","#50f4d3",1],
    ["hat","ハイハット","Hi-hat","#c4ff9b",0]
  ];

  function drawPendulums(ctx,time,count,read,mono,style) {
    const {depth=3,spin=100,pulse=100,trails=100,rings=100,glow=100} = style;
    const steps = Math.min(256, Math.max(24, count));
    const duration = Math.min(time, trails * 0.023);
    const frame = Math.floor(time*hz);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    function circle(x,y,r,alpha,fill=false) {
      ctx.globalAlpha = unit(alpha);
      ctx.beginPath();
      ctx.arc(x,y,r,0,tau);
      if (fill) ctx.fill(); else ctx.stroke();
    }
    for (const [i,[id,,,tint,band]] of voices.entries()) {
      const color = mono ? "#f4faff" : style[id] || tint;
      const radius = 54+i*45;
      const speed = (i%2 ? -1 : 1)*(0.42+(7-i)*0.086);
      ctx.strokeStyle = ctx.fillStyle = color;
      ctx.lineWidth = 1.4;
      circle(0,0,radius,0.24*rings/100);
      // Reconstruct each tip from absolute song time so seeking, frame rate
      // and offline rendering all produce the same fading path.
      const path = [];
      const joints = [];
      // Smooth the 60 Hz envelope, interpolating at each trail sample.
      // Index by song time, never by the number of rendered frames.
      const envelope = new Float32Array(Math.max(22,Math.ceil(duration*hz)+6));
      for (let n=0;n<envelope.length;n++) {
        envelope[n] = instrumentLevel(read,band,n);
      }
      function sample(age) {
        const n = Math.floor(age);
        const mix = age-n;
        return envelope[n]*(1-mix)+envelope[n+1]*mix;
      }
      let level = 0;
      for (let k=duration ? steps : 0; k>=0; k--) {
        const t = time-duration*k/steps;
        const age = Math.max(0,frame-t*hz);
        const energy = (sample(age)+2*sample(age+1)+sample(age+2))/4;
        const attack = Math.max(0,energy-sample(age+4));
        level = unit((energy+attack*0.45)*pulse/100);
        const clock = t*spin/100;
        const phase = i*2.399963+speed*clock;
        let x = radius*Math.cos(phase), y = radius*Math.sin(phase);
        let length = (28+i*1.9)*(0.62+0.75*level);
        for (let j=0;j<depth;j++) {
          if (!k) joints.push([x,y,length]);
          const angle = phase + (j%2 ? -1 : 1) *
            ((j+1)*(1.78+i*0.13)*clock + level*(1.15+j*0.48)) + j*2.1+i;
          x += length*Math.cos(angle);
          y += length*Math.sin(angle);
          length *= 0.59;
        }
        path.push([x,y]);
      }
      const [x,y] = path[path.length-1];
      if (duration) {
        // Fade by sample age even where a loop doubles back on itself.
        for (let b=0;b<12;b++) {
          const first = Math.floor(steps*b/12), last = Math.floor(steps*(b+1)/12);
          const weight = (b+1)/12;
          ctx.beginPath();
          ctx.moveTo(...path[first]);
          for (let n=first+1;n<=last;n++) ctx.lineTo(...path[n]);
          ctx.lineWidth = 1+weight*2.4;
          ctx.globalAlpha = weight*weight*(0.55+0.45*level);
          ctx.stroke();
        }
      }
      ctx.lineWidth = 1.25;
      for (const [a,b,r] of joints) {
        circle(a,b,r,(0.3+0.2*level)*rings/100);
        circle(a,b,2.8,0.88,true);
      }
      ctx.beginPath();
      ctx.moveTo(joints[0][0],joints[0][1]);
      for (const [a,b] of joints) ctx.lineTo(a,b);
      ctx.lineTo(x,y);
      ctx.lineWidth = 2.1;
      ctx.globalAlpha = 0.94;
      ctx.stroke();
      const size = 4+level*5;
      // A short attack lights only this voice. Rebuild the decay from the
      // score so seeking and low-frame-rate exports keep the same timing.
      let flash = 0;
      for (let age=0;glow && age<18;age++) {
        const rise = envelope[age]-envelope[age+3];
        const hit = unit((rise-0.045)*3.8)*unit(envelope[age]*3);
        flash = Math.max(flash,hit*Math.exp(-age/6)*(1-age/18));
      }
      const intensity = flash*glow/100;
      if (intensity>0.001) {
        const radius = size*(3+3*intensity);
        const halo = ctx.createRadialGradient(x,y,0,x,y,radius);
        halo.addColorStop(0,"#ffffff");
        halo.addColorStop(0.2,color);
        halo.addColorStop(0.55,color+"65");
        halo.addColorStop(1,color+"00");
        ctx.fillStyle = halo;
        circle(x,y,radius,intensity,true);
      }
      ctx.fillStyle = color;
      circle(x,y,size,1,true);
      ctx.fillStyle = "#ffffff";
      circle(x,y,size*0.55,1,true);
    }
  }

  function drawSol(ctx, frame, clock, progress, count, read, kick, dust, sun, mono, axis, style) {
    const {planetPulse=100, planetFlash=100, solarParticles=100, solarDistance=100} = style;
    const {glow=100, sparks=100, bars=100, pulse=100, trails=3} = style;
    const beat = (kick+read(0)*0.6)*pulse/100;
    const {cx,sx,cy,sy} = axis;
    const orbitRadii = [93,125,161,198,266,326,378,434];
    const sizes = [5,8,9,6,22,17,12,11];
    const colors = ["#b7a291","#f6ca82","#68bfff","#ee8054","#efc99d","#ffde97","#91ede7","#578bff"];
    function project(angle,r,h=0) {
      const x = r*Math.cos(angle), y = r*Math.sin(angle);
      const z = y*sx+h*cx;
      return [x*cy+z*sy,y*cx-h*sx,z*cy-x*sy];
    }
    function bloom(x,y,r,color,alpha) {
      const gradient = ctx.createRadialGradient(x,y,0,x,y,r);
      gradient.addColorStop(0,color);
      gradient.addColorStop(0.28,color+"66");
      gradient.addColorStop(1,color+"00");
      ctx.globalAlpha = unit(alpha);
      ctx.fillStyle = gradient;
      ctx.fillRect(x-r,y-r,2*r,2*r);
    }
    ctx.rotate(-0.22);
    ctx.globalCompositeOperation = "lighter";
    bloom(0,0,480,dust,0.14*glow/100);
    const bodies = [];
    orbitRadii.forEach((radius,i) => {
      const angle = i*2.4+clock*0.32*(240/radius)**1.5;
      const growth = unit((progress-0.035*i)*3.3);
      const signal = instrumentLevel(read,i,0);
      let flash = 0;
      for (let age=0; age<12; age++) {
        const attack = instrumentLevel(read,i,age)-instrumentLevel(read,i,age+3);
        flash = Math.max(flash,unit(attack*2)*Math.exp(-age/5));
      }
      const [x,y,z] = project(angle,radius);
      const expansion = (signal*0.48+flash*0.35)*planetPulse/100;
      const size = sizes[i]*(0.28+growth*0.72)*(1+expansion)*bars/100;
      if (size) bodies.push({x,y,z,size,i,flash:flash*planetFlash/100});
      for (let step=0;step<24 && trails;step++) {
        ctx.beginPath();
        const start = angle-step*trails*0.032;
        const a = project(start,radius), b = project(start-trails*0.032,radius);
        ctx.moveTo(a[0],a[1]);
        ctx.lineTo(b[0],b[1]);
        ctx.strokeStyle = i<4 ? sun : dust;
        ctx.lineWidth = 1.3+signal*2;
        ctx.globalAlpha = (1-step/24)*growth*(0.3+signal*0.6);
        ctx.stroke();
      }
    });
    // Fixed seeds keep the spiral continuous during seeking and offline rendering.
    const formation = unit(progress*1.65);
    for (let i=0;i<count*18*sparks/100;i++) {
      const u = (i*0.618034)%1;
      const noise = Math.sin(i*177.31);
      const radius = 64+u*390;
      const ring = orbitRadii[Math.floor(u*8)];
      const r = radius+(ring-radius)*formation+noise*(7+read(1)*9);
      const angle = u*8.7+i%3*tau/3+noise*0.44+clock*0.21*(250/radius)**1.28;
      const [x,y] = project(angle,r,Math.cos(i*47)*(5+28*(1-formation)));
      const energy = read(5+i%(2*bands));
      const size = 0.8+energy*2.8+read(2)*1.3;
      ctx.fillStyle = i%6===0 ? "#ffffff" : u<0.38 ? sun : dust;
      ctx.globalAlpha = unit((0.17+energy*0.66)*(1-0.74*formation)*(1+noise*0.55));
      ctx.fillRect(x,y,size,size);
    }
    // Reconstruct each burst from its birth time, independent of export FPS and orbit speed.
    for (let age=0; solarParticles && age<54 && age<=frame; age++) {
      const born = frame-age;
      const hit = read(3,age);
      const bass = read(0,age);
      if (hit<=0 && (born%4 || bass<0.08)) continue;
      const power = unit(hit+bass*0.7);
      const amount = Math.round((hit>0 ? 64 : 12)*power*solarParticles/100);
      const life = age/54;
      ctx.strokeStyle = sun;
      ctx.globalAlpha = power*(1-life)**2;
      ctx.beginPath();
      for (let j=0; j<amount; j++) {
        const angle = tau*j/amount+born*2.4;
        const speed = 0.65+0.35*Math.sin(j*43+born*17);
        const radius = 40*coreScale(style)+(100+310*power)*speed*(1-(1-life)**2)*solarDistance/100;
        const length = 2+power*16*(1-life);
        const dx = Math.cos(angle), dy = Math.sin(angle);
        ctx.moveTo(dx*radius,dy*radius);
        ctx.lineTo(dx*(radius+length),dy*(radius+length));
      }
      ctx.lineWidth = 1.4+power*1.8;
      ctx.stroke();
    }
    const solarRadius = (35+beat*13+formation*8)*coreScale(style);
    bodies.push({x:0,y:0,z:0,size:solarRadius,i:-1,flash:0});
    for (const {x,y,z,size,i,flash} of bodies.sort((a,b)=>a.z-b.z)) {
      const star = i===-1;
      const color = star ? sun : mono ? "#eeeeee" : colors[i];
      ctx.globalCompositeOperation = "lighter";
      bloom(x,y,size*(star ? 5.5 : 2.5),color,glow/100*(star ? 0.85+beat*0.3 : 0.38));
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      const offset = star ? 0 : size*0.62/Math.max(1,Math.hypot(x,y));
      const sphere = ctx.createRadialGradient(x-x*offset,y-y*offset,0,x,y,size);
      sphere.addColorStop(0,"#ffffff");
      sphere.addColorStop(star ? 0.68 : 0.32,star && !mono ? "#fff3bc" : color);
      sphere.addColorStop(1,star ? sun : "#080b19");
      ctx.fillStyle = sphere;
      ctx.beginPath();
      ctx.arc(x,y,size,0,tau);
      ctx.fill();
      if (flash>0.01) {
        ctx.globalCompositeOperation = "lighter";
        bloom(x,y,size*(3.8+Math.max(0,flash-1)),color,flash*glow/100);
        bloom(x,y,size*(1.6+Math.max(0,flash-1)),"#ffffff",flash*0.92);
      }
      if (i===5) {
        ctx.strokeStyle = color;
        ctx.lineWidth = size*0.18;
        ctx.beginPath();
        ctx.ellipse(x,y,size*1.85,size*0.52,-0.35,0,z>0 ? Math.PI : tau);
        ctx.stroke();
      }
    }
    return solarRadius;
  }

  // Keep a small copy of the background so additive glow and disk layers
  // cannot wash out the view through the center. Preserve the bright rim.
  let backdrop;
  function coreScale(style) {
    return Math.max(0.25,Math.min(2,(style.coreSize ?? 100)/100));
  }

  function captureCore(ctx,style) {
    const alpha = unit((style.coreTransparency ?? 92)/100);
    if (!alpha) return () => {};
    const m = ctx.getTransform();
    const extent = 140*coreScale(style);
    const w = Math.ceil(Math.hypot(m.a,m.c)*extent)+2;
    const h = Math.ceil(Math.hypot(m.b,m.d)*extent)+2;
    const x = Math.floor(m.e)-w, y = Math.floor(m.f)-h;
    backdrop ??= document.createElement("canvas");
    if (backdrop.width !== w*2) backdrop.width = w*2;
    if (backdrop.height !== h*2) backdrop.height = h*2;
    const layer = backdrop.getContext("2d");
    layer.clearRect(0,0,w*2,h*2);
    layer.drawImage(ctx.canvas,x,y,w*2,h*2,0,0,w*2,h*2);
    return radius => {
      layer.save();
      layer.setTransform(m.a,m.b,m.c,m.d,m.e-x,m.f-y);
      const fade = layer.createRadialGradient(0,0,0,0,0,radius);
      fade.addColorStop(0,"black");
      fade.addColorStop(0.46,"rgba(0,0,0,0.88)");
      fade.addColorStop(0.78,"rgba(0,0,0,0.522)");
      fade.addColorStop(1,"transparent");
      layer.globalCompositeOperation = "destination-in";
      layer.fillStyle = fade;
      layer.fillRect(-radius,-radius,2*radius,2*radius);
      layer.restore();
      ctx.resetTransform();
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = alpha;
      ctx.drawImage(backdrop,x,y);
    };
  }

  function draw(ctx, box, track, time, count, mono, style = {}, shape = "circle", inward = 0, diskAngles, duration = 10) {
    const {glow=100, sparks=100, bars=100, pulse=100, trails=3, spin=100} = style;
    // Keep the original look at 100%. Above it, widen each effect as well
    // as increasing intensity so the controls still work on bright footage.
    const boost = value => unit(value/100-1);
    const bloom = boost(glow), burst = boost(sparks), reach = boost(bars);
    const echo = boost(pulse), spread = boost(trails*100/3), speed = boost(Math.abs(spin));
    const frame = Math.floor(time * hz);
    const read = (i, age = 0) => {
      const f = frame - age;
      if (track) return track.data[Math.min(track.frames-1, f)*stride+i] || 0;
      if (i === 3) return f % 30 === 0 ? 0.85 : 0;
      return 0.48 + 0.26*Math.sin(f*0.12+i*1.4) + 0.15*Math.cos(i*0.6-f*0.09);
    };
    const bass = read(0), mid = read(1);
    let kick = 0, lift = 0;
    for (let age=0; age<16; age++) {
      kick = Math.max(kick, read(3,age) * Math.exp(-age/5));
      lift += read(4,age)/16;
    }
    const r = 224 + 42*bass + 35*kick + 48*lift;
    const ice = mono ? "#dadada" : style.main || "#47dfff";
    const gold = mono ? "#eeeeee" : style.accent || "#ff9950";
    const white = mono ? "#ffffff" : ice === "#47dfff" ? "#e3faff" : "#fffafa";
    ctx.save();
    ctx.translate(box.x+box.width/2, box.y+box.height/2);
    ctx.scale(box.width/1000, box.height/1000);
    if (shape === "pendulum") {
      drawPendulums(ctx,track ? time : time+3,count,read,mono,style);
      ctx.restore();
      return;
    }
    if (shape === "sol") {
      const reveal = captureCore(ctx,style);
      reveal(drawSol(ctx,frame,time*spin/100,unit(time/duration),count,read,kick,ice,gold,mono,diskOrientation(diskAngles),style));
      ctx.restore();
      return;
    }
    if (shape === "black_hole" || shape === "white_hole") {
      const whiteHole = shape === "white_hole";
      const inclination = diskOrientation(diskAngles ?? {x: whiteHole ? 65 : 72, y: 0});
      const reveal = captureCore(ctx,style);
      const radius = whiteHole
        ? drawWhiteHole(ctx,time,count,read,kick,ice,gold,style,inclination)
        : drawBlackHole(ctx,time,count,read,kick,ice,gold,white,style,inclination);
      reveal(radius);
      ctx.restore();
      return;
    }
    ctx.globalCompositeOperation = "lighter";
    const flat = shape === "bar";
    const points = Object.hasOwn(outlines,shape) ? contour(shape) : null;
    const round = !flat && !points;
    function point(side, u, radius) {
      if (flat) return [side*u*480, 145-(radius-224)*2.35];
      if (round) return [side*Math.sin(Math.PI*u)*radius, Math.cos(Math.PI*u)*radius];
      const t = u*384, i = Math.min(383,Math.floor(t)), mix = t-i;
      const a = points[i], b = points[i+1];
      return [side*radius*(a.x+(b.x-a.x)*mix), radius*(a.y+(b.y-a.y)*mix)];
    }
    function along(angle, radius) {
      const phase = ((0.5-angle/Math.PI)%2+2)%2;
      return phase <= 1 ? point(1,phase,radius) : point(-1,2-phase,radius);
    }
    if (round) {
      const halo = ctx.createRadialGradient(0,0,0,0,0,490);
      halo.addColorStop(0, ice+"00");
      halo.addColorStop((r-70)/490, ice+"08");
      halo.addColorStop(r/490, ice+"48");
      halo.addColorStop((r+55)/490, ice+"15");
      halo.addColorStop(1, ice+"00");
      ctx.fillStyle = halo;
      ctx.globalAlpha = Math.min(1, glow/100);
      ctx.fillRect(-490,-490,980,980);
      if (glow > 100) {
        ctx.globalAlpha = glow/100-1;
        ctx.fillRect(-490,-490,980,980);
      }
    }
    function stroke(color, width, opacity) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.globalAlpha = unit(opacity);
      ctx.stroke();
    }
    function arc(radius, color, width, alpha, a=0, span=tau) {
      ctx.beginPath();
      if (round) ctx.arc(0,0,radius,a,a+span);
      else {
        const steps = flat && span === tau ? 1 : Math.ceil(192*span/tau);
        for (let i=0; i<=steps; i++) {
          const xy = flat && span === tau
            ? point(i ? 1 : -1,1,radius)
            : along(a+span*i/steps,radius);
          ctx.lineTo(...xy);
        }
      }
      stroke(color,width,alpha);
    }
    if (!round) {
      ctx.lineJoin = "round";
      arc(r,ice,160,0);
      for (let width=160; width>=5; width-=5) {
        stroke(ice,width,glow/100*(0.004+0.04*Math.exp(-width/25)));
      }
    }
    if (bloom) {
      arc(r,ice,240,0.10*bloom);
      for (let width=216; width>=24; width-=24) stroke(ice,width,bloom*(0.025+1.6/width));
      arc(r,white,6,0.7*bloom);
    }
    for (let age=0; pulse && age<25+12*echo; age++) {
      const hit = read(3,age);
      if (!hit) continue;
      const progress = age/(25+12*echo);
      const radius = r+(490-r)*Math.sqrt(progress);
      const alpha = hit*(1-progress)**(2-echo)*pulse/100;
      arc(radius, gold, 1+(4+7*echo)*(1-progress), alpha);
      if (echo) {
        stroke(gold,18+16*echo,0.16*alpha*echo);
        arc(radius-34*echo, gold, 3, alpha*echo*0.8);
        arc(radius-48*echo, white, 1.5, alpha*echo*0.6);
      }
    }
    // Each half reads its own channel, bass at the bottom and treble at the crown.
    const n = Math.max(12, Math.round(count/2));
    // Fill only the aperture. Taper each band toward the centre to prevent
    // overlapping strokes from saturating the middle at full depth.
    const depth = flat ? 0 : unit(inward/100);
    const innerEdge = r-64;
    const floor = innerEdge*(1-depth);
    for (const side of [-1,1]) {
      const index = 5 + (side === 1 ? bands : 0);
      const sample = (u, age) => {
        const x = u*(bands-1), b = Math.floor(x);
        return read(index+b,age)*(1-x+b)+read(index+Math.min(bands-1,b+1),age)*(x-b);
      };
      if (depth > 0) {
        const fade = unit(depth*10);
        for (let j=0; j<n; j++) {
          const u = (j+0.5)/n;
          const v = sample(u,0);
          const half = (0.18+0.24*v)/n;
          const top = innerEdge+24;
          const tip = floor + (innerEdge-floor)*(1-v)*0.56;
          ctx.beginPath();
          ctx.moveTo(...point(side,u-half,top));
          ctx.lineTo(...point(side,u+half,top));
          ctx.lineTo(...point(side,u+half,floor));
          ctx.lineTo(...point(side,u-half,floor));
          ctx.fillStyle = ice;
          ctx.globalAlpha = fade*(0.06+0.42*v*v);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(...point(side,u,top));
          ctx.lineTo(...point(side,u,tip));
          stroke(v>0.72 ? gold : ice,1+v,fade*v*0.77);
        }
        for (let layer=0; layer<=trails; layer++) {
          ctx.beginPath();
          for (let j=0; j<=2*n; j++) {
            const u = j/(2*n);
            const wave = (1-sample(u,layer*2))*Math.sin(Math.PI*u);
            const radius = floor+(innerEdge-floor)*(layer+wave*0.88)/(trails+1);
            ctx.lineTo(...point(side,u,radius));
          }
          stroke(ice,8,fade*glow/1200);
          stroke(layer ? ice : white,1.6,fade*(layer ? 0.55 : 0.86));
        }
      }
      for (let j=0; bars && j<n; j++) {
        const u = (j+0.5)/n;
        const v = sample(u,0), old = sample(u,5);
        const raw = ((94+62*lift)*v*v + 56*Math.max(0,v-old))*bars/100;
        // Soft saturation leaves headroom for peaks on loud tracks.
        const room = 471-r;
        const length = 6 + (1-reach)*Math.min(room,raw)
          + reach*room*Math.tanh((raw+room*v*0.85)/room);
        ctx.beginPath();
        ctx.moveTo(...point(side,u,r+6));
        ctx.lineTo(...point(side,u,r+length));
        const thickness = Math.min(10, (flat ? 315 : r*2)/n);
        stroke(ice, thickness, 0.22+0.58*v);
        if (bloom) stroke(ice, thickness*2.6, bloom*v*0.32);
        if (v > 0.48) {
          arc(r+length+5, v>0.71 ? gold : white, 3, v, Math.PI*(0.5-side*u)-1/n, 2/n);
        }
      }
      for (let trail=trails; trail>=0; trail--) {
        ctx.beginPath();
        for (let j=0; j<=n*2; j++) {
          const u = j/(n*2), angle = Math.PI*u;
          const wave = Math.sin(angle)*(sample(u,Math.round(trail*(2+2*spread)))-0.32);
          const radius = r-12-trail*(6+10*spread) + wave*(34+mid*40) + 8*mid*Math.sin(9*angle-time*5+trail*spread);
          ctx.lineTo(...point(side,u,radius));
        }
        stroke(ice, 10, 0.075*glow/100);
        stroke(trail ? ice : white, trail ? 1.6+spread : 3, trail ? 0.52+0.2*spread : 0.96);
      }
    }
    arc(r, white, 1.6, 0.9);
    arc(r-52, ice, 1, 0.58);
    for (let j=0; j<12; j++) {
      const a = j*tau/12 + time*0.14*spin/100*(1+6*speed);
      if (speed && j%3 === 0) {
        const head = a + (spin>0 ? 0.36 : 0);
        for (let k=0;k<8;k++) {
          const start = head-(spin>0 ? k+1 : -k)*0.125*speed;
          arc(r-32,gold, (11-k)*speed,(1-k/8)*speed,start,0.125*speed);
        }
      }
      arc(r-43, j%3 ? ice : gold, j%3 ? 2 : 5, 0.75, a, 0.36);
      arc(r-64, white, 1.6, 0.6, -a, 0.08);
    }
    // Reconstruct sparks from their birth time, including after a seek.
    for (let age=0; age<36; age++) {
      const air = read(2,age);
      const strength = unit(air + 2.2*Math.max(0,air-read(2,age+2)));
      const life = age/36;
      const intensity = strength + burst*(Math.sqrt(strength)-strength);
      for (let j=0; j<Math.floor(intensity*12*sparks/100); j++) {
        const seed = (frame-age)*29+j;
        const angle = seed*2.39996 + (0.14+0.28*burst)*life;
        const radius = Math.min(472, r+12+life*(140+62*Math.sin(seed*17)+burst*45));
        const tip = Math.min(490,radius + 2 + 13*strength**2 + 44*burst*intensity*(1-life));
        ctx.beginPath();
        ctx.moveTo(...along(angle,radius));
        ctx.lineTo(...along(angle,tip));
        stroke(j%3 ? ice : gold, 1.4+j%3+burst, intensity*(1.6+burst)*(1-life));
        if (strength > 0.72) stroke(white, 1.2, (1-life)*0.86);
      }
    }
    ctx.restore();
  }

  // Index attacks once so a seek needs no playback history.
  const scans = new WeakMap();
  function drawSieve(ctx, box, track, time, count, mono, profile = {}, settings) {
    const fusion = settings && settings.mode !== "simple";
    const level = key => !fusion ? 1 : settings[key+"Enabled"] === false ? 0 : unit((settings[key] ?? 100)/100);
    const panels = fusion ? ["math","tree","audio"].filter(key => level(key)) : [];
    const limit = Math.max(24, Math.min(256, Math.round(count)));
    const frame = track ? Math.min(track.frames-1, Math.floor(time*hz)) : 0;
    if (track && !scans.has(track)) {
      const steps = new Uint32Array(track.frames);
      for (let f=0, n=0; f<steps.length; f++) {
        if (track.data[f*stride+3] > 0) n++;
        steps[f] = n;
      }
      scans.set(track, steps);
    }
    const steps = track ? scans.get(track) : null;
    const active = 2 + (steps ? steps[frame] : Math.floor(time*2)) % (limit-1);
    const read = i => track ? track.data[frame*stride+i] || 0 : 0.45;
    const bass = unit(read(0)*(profile.lowGain ?? 1));
    const mid = unit(read(1)*(profile.midGain ?? 1));
    const air = unit(read(2)*(profile.highGain ?? 1));
    let hit = 0;
    for (let age=0; steps && age<=Math.min(frame,18); age++) {
      hit = Math.max(hit, track.data[(frame-age)*stride+3]*Math.exp(-age/7));
    }
    const ice = mono ? "#dedede" : "#87dcff";
    const gold = mono ? "#eeeeee" : "#ffc769";
    const prime = mono ? "#aaaaaa" : "#ff8277";
    const w = box.width, h = box.height*(panels.length ? .69 : 1);
    const dx = w*.94/(limit-2), dy = h*.59/(Math.floor(limit/2)-1);
    const x = n => w*.03+(n-2)*dx;
    const size = Math.min(w/48,h/34);
    const factors = new Uint8Array(limit+1);
    ctx.save();
    ctx.translate(box.x,box.y);
    ctx.beginPath();
    ctx.rect(0,0,w,box.height);
    ctx.clip();
    ctx.fillStyle = "rgba(3,10,18,.66)";
    ctx.fillRect(0,0,w,box.height);
    ctx.lineWidth = Math.max(.6,size*.065);
    ctx.strokeStyle = ice;
    ctx.globalAlpha = .16;
    ctx.beginPath();
    for (let n=2;n<=limit;n++) {
      ctx.moveTo(x(n),h*.09);
      ctx.lineTo(x(n),h*.9);
    }
    ctx.stroke();
    // A harmonic comb above the divisor rows.
    ctx.globalAlpha = .85*level("waves");
    ctx.beginPath();
    for (let i=0;i<=(limit-2)*16;i++) {
      const n = 2+i/16;
      const ripple = Math.sin(tau*n*2-time*5)*air*.28;
      const wave = Math.cos(Math.PI*n)**8*(.45+bass+hit*.35)+ripple;
      ctx.lineTo(x(n),h*(.15-.042*wave));
    }
    ctx.stroke();
    const radius = Math.min(dx,dy)*.27;
    // Reuse one gradient in local coordinates across all exact multiples.
    const halo = ctx.createRadialGradient(0,0,0,0,0,1);
    halo.addColorStop(0,"white");
    halo.addColorStop(.19,gold);
    halo.addColorStop(1,mono ? "#eeeeee00" : "#ffc76900");
    for (let d=2;d<=limit/2;d++) {
      const y = h*.21+(d-2)*dy;
      ctx.globalAlpha = (fusion ? .24+.36*air : .13+.17*air)*level("waves");
      ctx.beginPath();
      for (let i=0;i<=(limit-2*d)*4;i++) {
        const n = 2*d+i/4;
        ctx.lineTo(x(n),y+dy*(.12+.25*air)*Math.sin(tau*n/d-time*(fusion ? 6 : 3)));
      }
      ctx.stroke();
      for (let n=2*d;n<=limit;n+=d) {
        factors[n]++;
        const focus = n===active ? 1+hit : 0;
        const r = radius*(1.75+mid+focus);
        ctx.save();
        ctx.translate(x(n),y);
        ctx.scale(r*1.45,r);
        ctx.globalAlpha = unit(.48+mid*.7+focus)*level("dots");
        ctx.fillStyle = halo;
        ctx.fillRect(-1,-1,2,2);
        ctx.restore();
        if (fusion && n===active && level("flow")) {
          // Each exact divisor sends a pulse down to its column's sum.
          const phase = (time*1.65+d*.137)%1;
          const end = y+(h*.92-y)*(1-(1-phase)**2);
          ctx.fillStyle = gold;
          for (let j=0;j<7;j++) {
            ctx.globalAlpha = level("flow")*(1-j/7)*(.65+.35*hit);
            ctx.fillRect(x(n)-radius*.48,end-j*radius,radius*.96,radius);
          }
        }
      }
    }
    if (fusion) {
      const column = Math.max(dx,size*.7);
      for (let i=1;i<=7;i++) {
        const previous = 2+(active-2-i+limit-1)%(limit-1);
        ctx.globalAlpha = level("trail")*(1-i/8)*(.07+.15*hit);
        ctx.fillStyle = factors[previous] ? gold : prime;
        ctx.fillRect(x(previous)-column*.45,h*.08,column*.9,h*.84);
      }
      if (!factors[active]) {
        const width = column*(1.5+hit);
        const glow = ctx.createLinearGradient(x(active)-width,0,x(active)+width,0);
        glow.addColorStop(0,prime+"00");
        glow.addColorStop(.5,prime);
        glow.addColorStop(1,prime+"00");
        ctx.fillStyle = glow;
        ctx.globalAlpha = level("prime")*(.22+.32*hit);
        ctx.fillRect(x(active)-width,h*.08,width*2,h*.84);
      }
    }
    ctx.fillStyle = factors[active] ? gold : prime;
    ctx.globalAlpha = (.55+hit*.4)*level("scan");
    ctx.fillRect(x(active)-size*.045,h*.08,size*.09,h*.84);
    ctx.font = "600 "+size+"px monospace";
    ctx.globalAlpha = 1;
    ctx.textAlign = "left";
    ctx.fillStyle = ice;
    ctx.fillText("WAVE SIEVE  /  02–"+limit,w*.02,h*.056);
    ctx.textAlign = "right";
    ctx.fillStyle = factors[active] ? gold : prime;
    ctx.fillText(active+(factors[active] ? "  ·  COMPOSITE" : "  ·  PRIME"),w*.98,h*.056);
    ctx.textAlign = "center";
    ctx.font = size*.83+"px monospace";
    const interval = Math.ceil(size*1.85/dx);
    for (let n=2;n<=limit;n++) {
      const height = h*.115*(.55+bass*.45)*Math.min(1,factors[n]/7);
      ctx.fillStyle = factors[n] ? gold : prime;
      ctx.globalAlpha = n===active ? 1 : .68;
      if (height) {
        ctx.beginPath();
        ctx.moveTo(x(n)-dx*.46,h*.92);
        ctx.lineTo(x(n),h*.92-height);
        ctx.lineTo(x(n)+dx*.46,h*.92);
        ctx.globalAlpha *= level("peaks");
        ctx.fill();
        ctx.globalAlpha = n===active ? 1 : .68;
      } else ctx.fillRect(x(n)-dx*.13,h*.92,dx*.26,size*.1);
      if (n===active || (n%interval===0 && Math.abs(n-active)>=interval)) {
        ctx.fillText(String(n),x(n),h*.975);
      }
    }
    if (panels.length) {
      const height = box.height-h, width = w/panels.length;
      const font = Math.min(width/15,height/10,w/38);
      const divisors = [], primes = [];
      for (let d=2, rest=active; d<=active; d++) {
        if (d<active && active%d===0) divisors.push(d);
        while (rest%d===0) { primes.push(d); rest/=d; }
      }
      const color = divisors.length ? gold : prime;
      ctx.translate(0,h);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      for (const key of panels) {
        const opacity = level(key);
        const label = (text,y,ink=ice,scale=1,left=.07) => {
          ctx.globalAlpha = opacity;
          ctx.fillStyle = ink;
          ctx.font = "600 "+font*scale+"px monospace";
          ctx.fillText(text,width*left,height*y,width*(.94-left));
        };
        ctx.fillStyle = ice;
        ctx.globalAlpha = opacity*.4;
        ctx.fillRect(width*.06,height*.04,width*.88,1);
        if (key==="math") {
          label("01 / DIVISION",.16);
          const d = divisors.length ? divisors[Math.floor(time*2)%divisors.length] : active===2 ? 1 : 2;
          const remainder = active%d;
          label(active+" ÷ "+d+" = "+Math.floor(active/d)+(remainder ? " R"+remainder : ""),.34,color,1.25);
          label("REMAINDER  "+remainder,.49,"#ffffff");
          const all = [1,...divisors,active];
          label("DIVISORS  ·  "+all.length,.64);
          const split = Math.ceil(all.length/2);
          label(all.slice(0,split).join(" "),.78,color);
          label(all.slice(split).join(" "),.91,color);
        } else if (key==="tree") {
          label("02 / PRIME FACTORS",.16);
          ctx.textAlign = "center";
          label(String(active),.34,color,1.4,.5);
          ctx.strokeStyle = color;
          ctx.globalAlpha = opacity*.65;
          ctx.beginPath();
          primes.forEach((p,i) => {
            const pos = .5+(i-(primes.length-1)/2)*Math.min(.23,.82/primes.length);
            ctx.moveTo(width*.5,height*.44);
            ctx.lineTo(width*pos,height*.6);
            label(String(p),.69,"#ffffff",1,pos);
          });
          ctx.stroke();
          ctx.textAlign = "left";
          label(divisors.length ? primes.join(" × ") : "PRIME",.88,color);
        } else {
          label(track ? "03 / AUDIO" : "03 / DEMO",.16);
          ["BASS","MID","HIGH","KICK"].forEach((name,i) => {
            const y = .34+i*.135;
            label(name,y,i===3 ? gold : ice,.88);
            ctx.globalAlpha = opacity*.15;
            ctx.fillRect(width*.36,height*y-font*.22,width*.56,font*.44);
            ctx.globalAlpha = opacity;
            ctx.fillRect(width*.36,height*y-font*.22,width*.56*unit(i===3 ? hit : read(i)),font*.44);
          });
          for (let b=0;b<bands;b++) {
            const v = (read(5+b)+read(5+bands+b))*.5;
            ctx.fillStyle = b<5 ? gold : ice;
            ctx.fillRect(width*(.07+.85*b/bands),height*.96,width*.017,-height*.095*v);
          }
        }
        ctx.translate(width,0);
      }
    }
    ctx.restore();
  }

  // Cache the 25 paired branches of z1^5 + z2^5 = 1 independently of projection.
  let mesh;
  function calabiMesh(n) {
    const points = [], faces = [], rims = [], rows = Math.round(n*2/3)*2;
    function root(x,y,k) {
      const r = Math.hypot(x,y)**.4, a = .4*Math.atan2(y,x)+tau*k/5;
      return [r*Math.cos(a),r*Math.sin(a)];
    }
    for (let k=0;k<5;k++) for (let l=0;l<5;l++) {
      const hue = (169+29*k+13*l)%360;
      for (let i=0;i<=n;i++) for (let j=0;j<=rows;j++) {
        const u=tau*i/(4*n), b=1.36*(2*j/rows-1);
        const h=Math.cosh(b), s=Math.sinh(b), p=points.length;
        points.push([...root(Math.cos(u)*h,-Math.sin(u)*s,k),
          ...root(Math.sin(u)*h,Math.cos(u)*s,l),0,0,0,j,0]);
        if (j===0 || j===rows) rims.push({point:points[p],hue});
        if (i && j) faces.push({a:p,b:p-1,c:p-rows-2,d:p-rows-1,hue,z:0,
          rim:j===1 ? -1 : j===rows ? 1 : 0});
      }
    }
    return {n,points,faces,rows,rims};
  }

  // A fixed seed per attack keeps bursts identical across frame rates and seeks.
  function calabiBursts(ctx,box,track,time,params,mono,glow,fallbackLevel) {
    const amount=(params.calabiParticles ?? 100)/100;
    const size=Math.min(box.width,box.height)*(params.calabiSize ?? 100)/100;
    if (!amount || !size) return;
    const reach=(params.calabiDistance ?? 100)/100;
    const frame=Math.floor(time*hz);
    ctx.save();
    ctx.globalCompositeOperation="lighter";
    ctx.lineCap="round";
    for (let f=frame;f>=Math.max(0,frame-48);f--) {
      const hit=track ? track.data[f*stride+3] : f%36===0 && f>0 ? fallbackLevel : 0;
      if (!hit) continue;
      const age=time-f/hz;
      let seed=(f+1)*7919;
      const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
      const count=Math.round((12+36*hit)*amount);
      for (let i=0;i<count;i++) {
        const {point:p,hue}=mesh.rims[Math.floor(random()*mesh.rims.length)];
        const life=age/(.36+.44*random());
        const angle=Math.atan2(p[5],p[4])+(random()-.5)*1.5;
        const speed=(.15+.32*random())*(.6+.4*hit)*reach;
        const radius=size*(.0014+.0038*random())*(1-life);
        if (life>=1) continue;
        const dx=Math.cos(angle)*box.width*speed, dy=Math.sin(angle)*box.height*speed;
        const travel=life*(2-life);
        const x=p[4]+dx*travel, y=p[5]+dy*travel;
        const tail=Math.min(travel,.065*(1-life));
        ctx.globalAlpha=(1-life)*(.6+.4*hit);
        ctx.strokeStyle=`hsl(${hue} ${mono ? 0 : 94}% ${58+14*glow}%)`;
        ctx.lineWidth=radius*1.4;
        ctx.beginPath();
        ctx.moveTo(x-dx*tail,y-dy*tail);
        ctx.lineTo(x,y);
        ctx.stroke();
        ctx.fillStyle=glow ? "#fff" : ctx.strokeStyle;
        ctx.beginPath();
        ctx.arc(x,y,radius,0,tau);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // Rebuild travelling waves from recent attacks, so scrubbing needs no simulation state.
  function calabiWaves(track,time,rows,bass) {
    const waves = new Float32Array(rows+1);
    const frame = Math.floor(time*hz);
    for (let j=0;j<=rows;j++) {
      const r = Math.abs(2*j/rows-1);
      let wave = .42*bass*Math.sin(tau*(time*1.7-r*1.25));
      for (let age=0;age<=Math.min(frame,48);age++) {
        const index = (frame-age)*stride;
        const hit = track ? track.data[index+3] : (frame-age)%36===0 && frame>age ? .6 : 0;
        if (!hit) continue;
        const distance = (time-(frame-age)/hz)*1.9-r;
        const strength = track ? .55+.65*unit(track.data[index]) : 1;
        wave += hit*strength*Math.exp(-15*distance*distance)*Math.cos(distance*12);
      }
      waves[j] = Math.tanh(wave*1.4);
    }
    return waves;
  }

  function drawCalabi(ctx, box, track, time, params, mono, profile={}, fallback) {
    const n = Math.round(6+12*unit(((params.barCount || 96)-24)/232));
    if (mesh?.n !== n) mesh = calabiMesh(n);
    const {points,faces,rows} = mesh;
    const frame = Math.floor(time*hz);
    function energy(i,gain) {
      let value = 0;
      if (track) {
        for (let age=0;age<12 && age<=frame;age++) {
          value = Math.max(value,(track.data[(frame-age)*stride+i] || 0)*Math.exp(-age/6));
        }
      } else if (fallback) {
        const band = fallback.slice(Math.floor(i*fallback.length/3),Math.floor((i+1)*fallback.length/3));
        value = Math.max(0,...band);
      } else value = .15*(1-Math.cos(time*(2+i)));
      return unit(value*(gain ?? 1));
    }
    const bass=energy(0,profile.lowGain), mid=energy(1,profile.midGain), air=energy(2,profile.highGain);
    const angle=(params.calabiAngle ?? 38)*tau/360 + mid*.38;
    const yaw=.52+time*.24, pitch=-.37+.28*Math.sin(time*.33);
    const ca=Math.cos(angle), sa=Math.sin(angle), cy=Math.cos(yaw), sy=Math.sin(yaw);
    const cp=Math.cos(pitch), sp=Math.sin(pitch), scale=.204+.028*bass;
    const waves=calabiWaves(track,time,rows,bass);
    const edge=(params.calabiEdge ?? 100)/100;
    const strength=(params.calabiRipple ?? 100)/100;
    const glow=(params.calabiGlow ?? 100)/100;
    const light=air*glow;
    const flutter=.08*mid+.11*air;
    for (const p of points) {
      const z=p[1]*ca+p[3]*sa, q=z*cy-p[0]*sy;
      const x=p[0]*cy+z*sy, y=q*sp-p[2]*cp, depth=q*cp+p[2]*sp;
      const rim=(2*p[7]/rows-1)**4;
      const ripple=waves[p[7]]*strength;
      const bend=edge*flutter*rim*Math.sin(6*x+4*y+3*depth-time*10);
      const stretch=1+.105*ripple+bend;
      p[4]=x*stretch*box.width*scale;
      p[5]=(y*stretch+.09*ripple*Math.sin(depth*2))*box.height*scale;
      p[6]=depth+.16*ripple+bend;
      p[8]=ripple;
    }
    for (const f of faces) f.z=(points[f.a][6]+points[f.c][6])*.5;
    faces.sort((a,b)=>a.z-b.z || a.a-b.a);
    ctx.save();
    ctx.translate(box.x+box.width/2,box.y+box.height/2);
    ctx.lineWidth=Math.max(.55,Math.min(box.width,box.height)*.0013);
    ctx.strokeStyle=light>.25 ? `rgba(231,252,255,${unit((light-.25)*.84)})` : `rgba(7,16,39,${.44-light*1.76})`;
    for (const f of faces) {
      const a=points[f.a], b=points[f.b], c=points[f.c], d=points[f.d];
      ctx.beginPath();
      ctx.moveTo(a[4],a[5]); ctx.lineTo(b[4],b[5]);
      ctx.lineTo(c[4],c[5]); ctx.lineTo(d[4],d[5]); ctx.closePath();
      const crest=(a[8]+b[8])*.5;
      ctx.fillStyle=`hsl(${f.hue} ${mono ? 0 : 68}% ${Math.round(43+15*f.z+7*light+26*crest)}%)`;
      ctx.fill();
      ctx.stroke();
      if (f.rim && flutter*glow>.005) {
        const start=f.rim>0 ? a : b, end=f.rim>0 ? d : c;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(start[4],start[5]); ctx.lineTo(end[4],end[5]);
        ctx.lineCap="round";
        ctx.lineWidth*=1.5+light*2;
        ctx.strokeStyle=`rgba(255,255,255,${unit(flutter*6*glow)})`;
        ctx.stroke();
        ctx.restore();
      }
    }
    calabiBursts(ctx,box,track,time,params,mono,glow,fallback ? bass : .8);
    ctx.restore();
  }

  return {prepare, draw, drawSieve, drawCalabi, voices, cached: file => cache.has(file)};
})();
