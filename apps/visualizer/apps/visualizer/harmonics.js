/* Time-indexed harmonic surfaces and orbital point clouds. */
const Harmonics = (() => {
  "use strict";
  const tau=Math.PI*2, {sin,cos,abs,pow}=Math;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const palettes=[
    ["Original","#100f1a","#fff1cd","#ffc65d"],
    ["Yin Yang","#090912","#ffffff","#d5e7ff"],
    ["Ice Fire","#093156","#ff7435","#90f4ff"],
    ["Neon","#122269","#ff47cc","#42faff"],
    ["Galaxy","#301264","#538dff","#f4bcff"],
    ["Japan","#211822","#e53536","#ffe1a0"]
  ];
  // key, Japanese, English, default, minimum, maximum, unit or choices
  const spin=["spin","回転速度","Rotation",100,-200,200,"%"];
  const opacity=["opacity","不透明度","Opacity",100,0,100,"%"];
  const fields={
    yin_yang:[
      ["mode","形態","Form",0,0,3,["Auto","Torus","Star","Infinity"]],
      ["palette","デザインカラー","Palette",0,0,5,palettes.map(p=>p[0])],
      ["cycle","配色の自動切替","Cycle colors",false,0,1,"toggle"],
      ["seconds","切替間隔","Interval",5,1,60,"s"],
      spin,["x","X軸の傾き","X tilt",18,-90,90,"°"],["y","Y軸の傾き","Y tilt",0,-90,90,"°"],
      ["tube","トーラスの太さ","Tube width",100,20,125,"%"],
      ["lift","格子の浮き上がり","Cell lift",100,0,200,"%"],
      ["wave","陰陽の波打ち","Boundary waves",100,0,200,"%"],
      ["spring","ドーナツに戻る力（Auto）","Return force (Auto)",100,10,200,"%"],
      ["sensitivity","歌声への反応感度（Auto）","Vocal sensitivity (Auto)",100,0,200,"%"],
      ["morph","歌声による伸び（Auto）","Vocal stretch (Auto)",100,0,150,"%"],
      ["glow","発光","Glow",100,0,200,"%"],["trail","光の残像","Afterglow",60,0,150,"%"],
      ["amount","粒子の量","Particles",100,0,200,"%"],["distance","粒子の飛距離","Reach",100,0,200,"%"],
      ["size","粒子の大きさ","Particle size",100,0,300,"%"],opacity
    ],
    electron:[
      ["step","切替方法","Advance",0,0,2,["Beat","Timer","Manual"]],
      ["index","開始位置","Starting position",1,1,118,""],
      ["seconds","切替間隔","Interval",1,1,15,"s"],spin,
      ["orbitSize","中央の図形サイズ","Orbital size",145,25,250,"%"],
      ["showLeft","左の数値を表示","Show electron count",true,0,1,"toggle"],
      ["leftSize","左の数値サイズ","Left readout size",100,40,200,"%"],
      ["showRight","右の数値を表示","Show radius",true,0,1,"toggle"],
      ["rightSize","右の数値サイズ","Right readout size",100,40,200,"%"],
      ["pulse","脈動","Pulse",100,0,200,"%"],["spark","きらめき","Sparkle",100,0,200,"%"],
      ["blink","粒子の点滅","Particle blink",100,0,200,"%"],
      ["drift","粒子の揺らぎ","Particle motion",100,0,200,"%"],opacity
    ]
  };
  const defaults={};
  for(const [id,list] of Object.entries(fields)) defaults[id]=Object.fromEntries(list.map(f=>[f[0],f[3]]));
  function validate(params){
    for(const [id,list] of Object.entries(fields)){
      const saved=params[id];
      if(!saved) { delete params[id]; continue; }
      params[id]={};
      for(const [key,,,initial,min,max] of list){
        const value=saved[key];
        params[id][key]=typeof initial==="boolean" ? (typeof value==="boolean" ? value : initial) :
          Number.isFinite(value) ? Math.min(max,Math.max(min,Math.round(value))) : initial;
      }
    }
  }
  function panel(el,visual,en,rebuild){
    const id=visual.shapeId, s={...defaults[id],...visual.parameters[id]};
    if(rebuild){
      el.innerHTML='<div class="reactor-heading"><strong>'+(id==="electron"?"Orbital":"Yin Yang")+
        '</strong><button type="button" id="reactorReset">'+(en?"Reset":"初期化")+'</button></div>'+
        fields[id].map(([key,ja,label,,min,max,unit])=>{
          const attr=' id="harmonic-'+key+'" data-effect="'+key+'"';
          const title=en?label:ja;
          if(Array.isArray(unit)){
            const names=!en && key==="step"?["ビート","秒数指定","手動"]:unit;
            return '<label class="field">'+title+'<select'+attr+'>'+names.map((name,i)=>'<option value="'+i+'">'+name+'</option>').join("")+'</select></label>';
          }
          if(unit==="toggle") return '<label class="sieve-effect">'+title+'<input type="checkbox"'+attr+'></label>';
          return '<label class="field"><span>'+title+'<output></output></span><input type="range" min="'+min+'" max="'+max+'"'+attr+'></label>';
        }).join("");
    }
    for(const [key,,,,,,unit] of fields[id]){
      const input=el.querySelector("#harmonic-"+key);
      if(unit==="toggle") input.checked=s[key];
      else input.value=s[key];
      if(input.type==="range") input.parentElement.querySelector("output").value=s[key]+unit;
      if(key==="seconds") input.disabled=id==="electron"?s.step!==1:!s.cycle;
      if(key==="leftSize") input.disabled=!s.showLeft;
      if(key==="rightSize") input.disabled=!s.showRight;
      if(["spring","sensitivity","morph"].includes(key)) input.disabled=s.mode!==0;
      if(key==="palette" || key==="cycle") input.disabled=visual.colorId==="monochrome";
    }
  }

  const beatCache=new WeakMap();
  function read(track,t,fallback){
    const frame=Math.floor(t*60);
    if(!track){
      const level=i=>fallback?Math.max(0,...fallback.slice(Math.floor(i*fallback.length/3),Math.floor((i+1)*fallback.length/3))):.28+.22*sin(t*(3+i));
      return {low:level(0),mid:level(1),high:level(2),snap:level(1),hit:fallback?level(0):Math.exp(-7*(t%.6)),beats:Math.floor(t/.6),energy:level(1)};
    }
    if(!beatCache.has(track)){
      const counts=new Uint32Array(track.frames);
      for(let i=0,n=0,last=-20;i<track.frames;i++){
        if(track.data[i*77+3] && i-last>=12){ n++; last=i; }
        counts[i]=n;
      }
      beatCache.set(track,counts);
    }
    let hit=0,energy=0,snap=0;
    for(let i=0;i<=Math.min(59,frame);i++){
      const p=(frame-i)*77;
      hit=Math.max(hit,(track.data[p+3]||0)*Math.exp(-i/8));
      if(i<10) snap=Math.max(snap,clamp(4*((track.data[p+1]||0)-(track.data[p-153]||0)))*Math.exp(-i/5));
      energy+=(track.data[p+4]||0)/Math.min(60,frame+1);
    }
    const p=frame*77;
    return {low:track.data[p]||0,mid:track.data[p+1]||0,high:track.data[p+2]||0,hit,energy,snap,
      beats:beatCache.get(track)[Math.min(frame,track.frames-1)]};
  }
  function notesAt(track,t,trail){
    const notes=new Float32Array(12);
    if(!track){
      for(const i of [0,4,7]) notes[(i+Math.floor(t/2)*5)%12]=.5+.4*sin(3*t+i);
    } else if(track.pitches){
      const f=Math.floor(t*15);
      for(let j=0;j<=Math.min(f,Math.ceil(trail*.22));j++){
        const fade=j?Math.exp(-j*14/trail):1;
        for(let i=0;i<12;i++) notes[i]=Math.max(notes[i],(track.pitches[(f-j)*12+i]||0)*fade);
      }
    }
    return notes;
  }
  function line(ctx,x,y,r,color){
    ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=color;ctx.fill();
  }
  function halo(ctx,x,y,r,color){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,color+"00");
    line(ctx,x,y,r,g);
  }

  const springs=new WeakMap();
  function vocalStretch(track,s,t){
    if(!track?.vocalDrive || !s.sensitivity) return 0;
    let cached=springs.get(track);
    if(!cached || cached.spring!==s.spring || cached.sensitivity!==s.sensitivity){
      // Simulate at score rate, independent of preview/export FPS and seek order.
      const samples=new Float32Array(track.vocalDrive.length);
      const force=s.spring*.01, gain=s.sensitivity*.01;
      const damping=.48*Math.sqrt(force);
      let position=0,velocity=0;
      for(let f=0;f<samples.length;f++){
        const input=track.vocalDrive[f];
        const target=clamp(input*gain*gain-.12*Math.max(0,1-gain));
        if(target<position) velocity+=.115*force*(target-position)-damping*velocity;
        else velocity+=.115*(target-position)-.48*velocity;
        position+=velocity;
        if(position<0) position=velocity=0;
        samples[f]=clamp(position);
      }
      cached={samples,spring:s.spring,sensitivity:s.sensitivity};
      springs.set(track,cached);
    }
    return cached.samples[Math.floor(t*60)] ?? 0;
  }

  function yin(ctx,s,a,t,track,count,mono){
    const palette=mono?1:(s.palette+(s.cycle?Math.floor(t/s.seconds):0))%palettes.length;
    const [,dark,bright,gold]=palettes[palette];
    const notes=notesAt(track,t,s.trail);
    const spin=t*s.spin*.0026;
    const stretch=s.mode ? 0 : clamp(s.morph*.01*vocalStretch(track,s,t));
    const unfold=s.mode ? Number(s.mode!==1) : stretch*.72;
    const star=s.mode ? Number(s.mode===2) : stretch*.65;
    const ax=s.x*tau/360+(s.mode ? unfold*.95 : stretch*.72), ay=s.y*tau/360;
    const cx=cos(ax),sx=sin(ax),cy=cos(ay),sy=sin(ay);
    const pulse=1+.105*a.low+.05*a.hit;
    const light=s.glow*.01;
    const cols=2*Math.round(14+count*.15), rows=2*Math.round(cols*.23);
    const du=tau/cols,dv=tau/rows;
    function project(u,v,lift=0){
      const c=cos(v), h=sin(v);
      const petals=pow(.5+.5*cos(6*u),2);
      const ring=.57+.36*c*s.tube*.01;
      const flower=.075+abs(h)*(.8+star*(.37*petals-.31))+.065*c;
      const r=(ring+(flower-ring)*unfold+lift)*pulse;
      const x=r*cos(u+spin),y=r*sin(u+spin);
      const z=h*(.34*s.tube*.01*(1-unfold)+unfold*(.68+.09*c+.09*star*petals)+.27*stretch)+lift*h;
      const y1=y*cx-z*sx,z1=y*sx+z*cx;
      return [(x*cy+z1*sy)*414,y1*414,(z1*cy-x*sy)];
    }
    const cells=[],eyes=[];
    const shock=a.hit>0 ? 1.15-1.25*a.hit : -2;
    for(let i=0;i<cols;i++) for(let j=0;j<rows;j++){
      const u=i*du,v=(j+.5*(i%2))*dv;
      const r=.57+.36*cos(v);
      const x=r*cos(u),y=r*sin(u);
      const side=y>=0?1:-1;
      const d=Math.hypot(x,y-side*.495);
      const edge=x+.072*s.wave*.01*a.mid*sin(12*y+4*t);
      const white=d<.495+edge-x ? side>0 : edge>0;
      const pole=d<.136;
      const yang=pole ? side<0 : white;
      const note=(Math.round(i*12/cols)+j*7)%12;
      const strength=notes[note];
      const flow=pow(.5+.5*cos(3*v+(yang?-1:1)*t*5+2*u),6);
      const gain=yang?a.high:a.low;
      const wave=clamp(1-abs(r-shock)*6);
      const flash=clamp((.62*strength+gain*flow+.68*wave+.15*a.hit)*light);
      const lift=s.lift*.01*(.041*strength+.054*wave+.065*a.snap*flow);
      const p=project(u,v,lift);
      cells.push({u,v,lift,p,yang,flash,pole});
    }
    cells.sort((a,b)=>a.p[2]-b.p[2]);
    ctx.lineJoin="round";
    for(const {u,v,lift,p,yang,flash,pole} of cells){
      ctx.beginPath();
      for(let k=0;k<6;k++){
        const angle=k*tau/6;
        const q=project(u+du*2/3*cos(angle),v+dv/Math.sqrt(3)*sin(angle),lift);
        ctx.lineTo(q[0],q[1]);
      }
      ctx.closePath();
      ctx.fillStyle=yang?bright:dark;ctx.fill();
      ctx.fillStyle="rgba(4,6,20,"+clamp(.22-.2*p[2]-.12*cos(v)) +")";ctx.fill();
      if(flash>.03){
        ctx.fillStyle=gold+Math.round(175*flash).toString(16).padStart(2,"0");ctx.fill();
      }
      ctx.lineWidth=.85+flash*1.25;
      ctx.strokeStyle=yang && !pole && flash<.5 ? dark+"77" : gold+(flash>.55?"ee":"88");
      ctx.stroke();
      if(flash>.52) line(ctx,p[0],p[1],1.5+flash*2,"#fff");
    }
    // Pair of opposite poles on the visible side of the tube.
    for(const sign of [-1,1]){
      const p=project(sign*tau/4,Math.acos((.495-.57)/.36));
      eyes.push(p);
      const [x,y]=p;
      if(light) halo(ctx,x,y,(48+40*a.hit)*light,gold);
      line(ctx,x,y,19+9*a.hit,sign>0?dark:bright);
      line(ctx,x,y,6+8*a.hit,gold);
    }
    const active=Array.from(notes.keys()).filter(i=>notes[i]>.33).sort((i,j)=>notes[j]-notes[i]).slice(0,5).sort((i,j)=>i-j);
    if(light && active.length){
      ctx.save();
      ctx.globalAlpha*=clamp(light*(.48+.46*a.mid));
      ctx.lineWidth=2.5+4*a.mid;ctx.strokeStyle=gold;ctx.shadowBlur=9;ctx.shadowColor=gold;
      ctx.beginPath();
      for(const i of active){
        const p=project(i*tau/12,1.4,.04);
        ctx.lineTo(p[0],p[1]);
      }
      ctx.closePath();ctx.stroke();
      for(const i of active){
        const [x,y]=project(i*tau/12,1.4,.04);
        line(ctx,x,y,4+6*notes[i],"#fff");
      }
      ctx.restore();
    }
    if(s.size && s.amount){
      ctx.save();
      for(let j=0;j<2;j++){
        const [x,y]=eyes[j];
        const sign=j?1:-1, gain=j?a.high:a.low;
        for(let i=0;i<Math.floor(s.amount*.56);i++){
          const life=(t*1.35+i*.618)%1, angle=spin+sign*(tau/4+life*1.4+.55*sin(71*i));
          const power=clamp(.72*gain+.8*a.hit);
          const d=life*s.distance*(1.3+2*power)*(.85+.35*sin(33*i));
          ctx.globalAlpha=s.opacity*.01*(1-life)*power;
          line(ctx,x+d*cos(angle),y+d*sin(angle),s.size*.05*(1-life),i%2?bright:gold);
        }
      }
      ctx.restore();
    }
  }

  // Display pairs transcribed from the supplied animation, in its idealized filling order.
  const states=[];
  for(const [shell,...values] of [
    ["1s",53,31],["2s",163,109],["2p",81,65,54,47,41,36],
    ["3s",216,167],["3p",136,115,99,87,78,71],["4s",329,254],
    ["3d",159,130,111,96,85,76,69,63,58,54],["4p",145,128,115,104,95,88],
    ["5s",385,297],["4d",241,198,168,146,129,116,105,96,88,82],
    ["5p",169,150,134,122,111,103],["6s",424,327],
    ["4f",66,62,59,56,53,51,49,47,45,43,41,40,39,37],
    ["5d",282,232,197,171,151,135,123,112,103,96],
    ["6p",187,165,148,134,123,113],["7s",445,343],
    ["5f",77,73,69,65,62,59,57,54,52,50,48,47,45,44],
    ["6d",311,256,217,189,167,149,135,124,114,105],["7p",196,173,155,141,129,119]
  ]) values.forEach((pm,i)=>states.push({shell,pm,e:i+1,max:values.length}));

  // Sample stylized angular lobes once; time only changes the projection.
  const clouds=new Map();
  function cloud(kind,order){
    const key=kind*10+order;
    if(clouds.has(key)) return clouds.get(key);
    const points=[];
    let seed=971+key;
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<10000;i++){
      const z=2*rand()-1,r=Math.sqrt(1-z*z),theta=tau*rand();
      const x=r*cos(theta),y=r*sin(theta);
      const wave=kind===0?1:kind===1?abs(z):kind===2?
        (order===0?abs(3*z*z-1)/2:abs(2*x*z)):
        (order===0?abs(z*(5*z*z-3))/2:abs(3*x*x*y-y*y*y));
      const radius=(.045+.955*wave)*(.3+.7*pow(rand(),.24));
      const angle=order*2.4, tilt=order*1.18;
      const h=y*cos(tilt)-z*sin(tilt);
      points.push([(x*cos(angle)-h*sin(angle))*radius,(x*sin(angle)+h*cos(angle))*radius,
        (y*sin(tilt)+z*cos(tilt))*radius,rand()]);
    }
    clouds.set(key,points);
    return points;
  }
  function electron(ctx,s,a,t,count,mono){
    const step=s.step===0?a.beats:s.step===1?Math.floor(t/s.seconds):0;
    const index=(s.index-1+step)%states.length;
    const {shell,pm,e,max}=states[index], kind="spdf".indexOf(shell[1]);
    const color=mono?"#ffffff":["#ffd580","#ff688f","#9a90ff","#42e6d0"][kind];
    const yaw=t*s.spin*.004, tilt=.21+.22*sin(yaw*.6);
    const cx=cos(tilt),sx=sin(tilt),cy=cos(yaw),sy=sin(yaw);
    const zoom=s.orbitSize*.01;
    const scale=215*zoom*(1+(.18*a.low+.21*a.hit)*s.pulse*.01);
    const blink=s.blink*.01*clamp(.8*a.high+.65*a.snap+.55*a.hit);
    const drift=s.drift*.01*(.045*a.mid+.045*a.low+.065*a.hit);
    const layers=Math.min(e,max/2);
    const n=Math.floor(count*38/layers);
    const spark=(a.high+.4*a.mid)*s.spark*.01;
    ctx.save();
    ctx.globalCompositeOperation="lighter";
    ctx.globalAlpha*=.17;
    halo(ctx,0,0,scale*.85,color);
    ctx.restore();
    ctx.save();
    for(let k=0;k<layers;k++){
      const points=cloud(kind,k);
      for(let j=0;j<n;j++){
        const [x,y,z,b]=points[j];
        const xx=x*cy+y*sy,zz=y*cy-x*sy;
        const flicker=pow(.5+.5*cos(31*b+7*t),8)*spark;
        const phase=31*b+k*2;
        const flash=blink*cos(phase+15*t+4*zz);
        const dx=drift*(.6*sin(7*t+phase)+.4*cos(5*t+6*z));
        const dy=drift*(.6*cos(6*t+phase)+.4*sin(5*t+6*xx));
        const d=(1.25+1.75*b+2*flicker+.7*Math.max(0,flash))*Math.sqrt(zoom);
        ctx.globalAlpha=s.opacity*.01*clamp(.44+.28*zz+.35*flicker+.5*flash);
        ctx.fillStyle=flicker+.8*flash>.65?"white":color;
        ctx.fillRect((xx+dx)*scale-d/2,(zz*sx-z*cx+dy)*scale-d/2,d,d);
      }
    }
    ctx.restore();
    line(ctx,0,0,(5+6*a.hit)*Math.sqrt(zoom),"#fff");
    ctx.save();
    ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.shadowColor="#030613";ctx.shadowBlur=7;ctx.lineJoin="round";
    function label(str,x,y,size,ink){
      ctx.font="bold "+size+"px system-ui";
      ctx.lineWidth=5;ctx.strokeStyle="#0b0d18";ctx.strokeText(str,x,y);
      ctx.fillStyle=ink;ctx.fillText(str,x,y);
    }
    if(s.showLeft){
      const exponent=String(e).split("").map(v=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(v)]).join("");
      const size=s.leftSize*.01;
      ctx.save();
      ctx.translate(-490+116*size,0);
      ctx.scale(size,size);
      label(shell+exponent,0,-14,69,color);
      label(e+" / "+max+" e⁻",0,48,28,"white");
      ctx.restore();
    }
    if(s.showRight){
      const size=s.rightSize*.01;
      ctx.translate(490-120*size,0);
      ctx.scale(size,size);
      label((index>=103?"≈ ":"")+pm+" pm",0,-18,44,"white");
      ctx.fillStyle="#d7e4f4";ctx.fillRect(-95,31,190,3);
      for(let j=0;j<=5;j++) ctx.fillRect(-95+j*38,26,2,13);
      line(ctx,-95+190*pm/500,32,9,color);
      label("0",-95,61,21,"white");label("500",95,61,21,"white");
    }
    ctx.restore();
  }
  function draw(ctx,box,track,t,visual,fallback){
    const id=visual.shapeId, params=visual.parameters;
    const s={...defaults[id],...params[id]};
    if(!s.opacity) return;
    ctx.save();
    ctx.translate(box.x+box.width/2,box.y+box.height/2);
    ctx.scale(box.width/1000,box.height/1000);
    ctx.globalAlpha=s.opacity*.01;
    const audio=read(track,t,fallback);
    const count=Math.min(256,Math.max(24,Number(params.barCount)||96));
    const mono=visual.colorId==="monochrome";
    if(id==="electron") electron(ctx,s,audio,t,count,mono);
    else yin(ctx,s,audio,t,track,count,mono);
    ctx.restore();
  }
  return {fields,validate,panel,draw};
})();
