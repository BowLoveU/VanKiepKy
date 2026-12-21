'use strict';
// The ensemble owns its noise source and never consumes the game's random rolls.
const SilkEnsemble=(()=>{
 const hz=n=>440*2**((n-69)/12);
 const strings={
   // Pluck position, spectral tilt, decay time, stiffness, pick noise, level.
   qin:[.32,1.52,1.04,.00008,.07,.139],
   zheng:[.18,1.28,1.24,.00022,.15,.103],
   pipa:[.105,1.22,.31,.00031,.22,.096],
   ruan:[.30,1.18,.51,.00013,.14,.136],
   yangqin:[.15,1.44,.66,.00025,.08,.094]
 };
 const winds={
   // Harmonics, attack, release, vibrato in cents, gain, breath.
   xiao:[[1,.18,.19,.04,.025],.117,.29,12,.101,.085],
   dizi:[[1,.48,.24,.18,.058,.037,.021],.046,.145,14,.081,.047],
   erhu:[[1,.72,.43,.54,.24,.15,.17,.08,.042,.032,.027,.019],.092,.22,24,.079,.028],
   sheng:[[1,.22,.51,.17,.19,.06,.07],.23,.42,3,.052,.007],
   strings:[[1,.52,.29,.18,.22,.1,.073,.051,.038,.025,.018],.32,.57,6,.063,.017],
   horn:[[1,.84,.63,.38,.24,.17,.095,.05],.09,.31,4,.085,.015]
 };
 const drums={
   // Modal frequencies, pitch drop, decay time, skin or metal noise, level.
   war:[[66,99,147,222,315],.97,.34,.26,.30],
   tang:[[112,177,241,323,450],.64,.21,.32,.213],
   rim:[[308,457,706,960],.42,.09,.55,.14],
   wood:[[790,1265,2160],.08,.049,.24,.072],
   gong:[[94,139,188,256,360,488,653,819,1040,1324],-.39,1.06,.15,.175],
   cymbal:[[2575,3190,4210,5110,6220,7555,8920],.03,.36,.92,.068],
   sand:[[5200,6830],0,.044,1,.056]
 };
 function bank(ctx){
   let seed=48897;
   const noise=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/2147483648-1);
   const cache=new Map(),sr=24000;
   const buffer=(seconds,channels=1)=>ctx.createBuffer(channels,Math.ceil(sr*seconds),sr);
   function room(){
     const sr=ctx.sampleRate,b=ctx.createBuffer(2,Math.ceil(sr*2.9),sr);
     for(let side=0;side<2;side++){
       const data=b.getChannelData(side);
       let tail=0;
       for(let i=510+side*127;i<data.length;i++){
         tail+=.41*(noise()-tail);
         data[i]=tail*Math.exp(-i/(sr*.49))
       }
     }
     return b
   }
   // Integrate damped modes by recurrence. Upper partials die sooner than the body.
   function mode(data,f,level,decay){
     if(f>sr*.46)return;
     const a=2*Math.PI*f/sr,r=Math.exp(-1/(sr*decay)),k=2*r*Math.cos(a),rr=r*r;
     let prev=0,y=Math.sin(a)*level;
     const end=Math.min(data.length,Math.ceil(6*decay*sr));
     for(let i=0;i<end;i++){
       data[i]+=y;
       const next=k*y-rr*prev;prev=y;y=next
     }
   }
   function struck(name,f){
     const bell=name==='bell';
     const [pos,tilt,tail,stiff,pick,level]=strings[name]||[0,0,1.28,0,.035,.078];
     const b=buffer(3*tail),data=b.getChannelData(0);
     if(bell){
       [1,2.01,2.71,3.99,5.41,6.78].forEach((r,i)=>mode(data,f*r,level*[1,.33,.28,.14,.09,.04][i],tail/(1+i*.63)))
     }else{
       for(let h=1;h<=18;h++){
         const amp=level*Math.sin(h*Math.PI*pos)/Math.sin(Math.PI*pos)/h**tilt;
         const freq=f*h*Math.sqrt(1+stiff*h*h);
         const decay=tail/(1+.26*(h-1));
         mode(data,freq,amp,decay);
         if(name==='yangqin'||name==='zheng')mode(data,freq*1.0037,amp*.47,decay*.91)
       }
     }
     for(let i=0;i<sr*.075;i++)data[i]+=noise()*pick*level*Math.exp(-i/(sr*.009));
     return b
   }
   function drum(name){
     const [modes,bend,decay,rough,level]=drums[name];
     const b=buffer(4.7*decay),data=b.getChannelData(0);
     const metal=name==='gong',hiss=name==='sand'||name==='cymbal';
     modes.forEach((f,j)=>{
       const amp=level*(1-rough)/(1+j*.69);
       const tail=decay/(1+j*.28);
       for(let i=0;i<data.length;i++){
         const t=i/sr,phase=t+bend*(1-Math.exp(-t*33))/33;
         data[i]+=amp*Math.sin(2*Math.PI*f*phase)*Math.exp(-t/tail)
       }
     });
     let prev=0;
     for(let i=0;i<data.length;i++){
       const t=i/sr,x=noise();
       data[i]+=level*rough*(hiss?x-prev*.8:x)*Math.exp(-t/(hiss?decay:metal?.16:.014));
       data[i]*=Math.min(1,t/(metal?.064:.0012));prev=x
     }
     return b
   }
   function get(key,create){
     if(!cache.has(key))cache.set(key,create());
     return cache.get(key)
   }
   function breath(){
     const b=buffer(1),data=b.getChannelData(0);
     for(let i=0;i<data.length;i++)data[i]=noise();
     return b
   }
   return {room:get('room',room),air:get('air',breath),
     wave:name=>get(name,()=>ctx.createPeriodicWave(new Float32Array(winds[name][0].length+1),Float32Array.of(0,...winds[name][0]))),
     drum:name=>get(name,()=>drum(name)),
     string:(name,n)=>get(name+n,()=>struck(name,hz(n)))}
 }
 function roomOutput(ctx,samples,destination){
   const input=ctx.createGain(),hall=ctx.createConvolver(),wet=ctx.createGain();
   hall.buffer=samples.room;wet.gain.value=.62;
   input.connect(destination);input.connect(hall);hall.connect(wet);wet.connect(destination);
   return input
 }
 function create(ctx,samples,destination,shared=false){
   const dry=ctx.createGain();
   dry.connect(shared?destination:roomOutput(ctx,samples,destination));
   const pans=new Map();
   function pan(x){
     if(!ctx.createStereoPanner)return dry;
     if(!pans.has(x)){
       const node=ctx.createStereoPanner();node.pan.value=x;node.connect(dry);pans.set(x,node)
     }
     return pans.get(x)
   }
   function bowed(name,n,t,d,v,out,slide){
     const [,rise,tail,depth,level,air]=winds[name];
     const attack=Math.min(d*.34,rise),end=t+d;
     const gain=ctx.createGain(),amp=gain.gain;
     amp.setValueAtTime(0,t);amp.linearRampToValueAtTime(level*v,t+attack);
     amp.linearRampToValueAtTime(level*v*.78,end);amp.setTargetAtTime(0,end,tail*.28);
     gain.connect(out);
     const count=name==='strings'?3:name==='sheng'?2:1;
     for(let i=0;i<count;i++){
       const osc=ctx.createOscillator();osc.setPeriodicWave(samples.wave(name));osc.frequency.value=hz(n);
       const offset=(i-(count-1)/2)*8;
       const curve=Float32Array.from({length:Math.max(12,Math.ceil(d*52))},(_,j)=>{
         const at=j/52;
         return offset+depth*Math.min(1,at*3)*Math.sin(2*Math.PI*(5.2+.09*i)*at)+
          (slide||(name==='erhu'?-46:-13))*Math.exp(-at/.042)
       });
       osc.detune.setValueCurveAtTime(curve,t,curve.length/52);
       const part=ctx.createGain();part.gain.value=1/Math.sqrt(count);
       osc.connect(part);part.connect(gain);osc.start(t);osc.stop(end+tail*1.6)
     }
     const wind=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),blow=ctx.createGain();
     wind.buffer=samples.air;wind.loop=true;filter.type='bandpass';filter.frequency.value=Math.min(5000,1800+hz(n)*2);
     blow.gain.value=air;wind.connect(filter);filter.connect(blow);blow.connect(gain);
     wind.start(t,(n%10)/13);wind.stop(end+tail)
   }
   function play(name,n,t,d,v,x=0,slide=0){
     const out=pan(x);
     if(winds[name])return bowed(name,n,t,d,v,out,slide);
     const node=ctx.createBufferSource(),gain=ctx.createGain(),amp=gain.gain;
     if(drums[name]){
       node.buffer=samples.drum(name);node.playbackRate.value=2**(n/12);
       d=node.buffer.duration/node.playbackRate.value
     }else{
       const key=Math.round(n/3)*3;
       node.buffer=samples.string(name,key);node.playbackRate.value=2**((n-key)/12);
       if(name==='zheng'&&slide===-138){
         node.detune.setValueAtTime(slide,t);
         node.detune.linearRampToValueAtTime(13,t+.105);
         node.detune.linearRampToValueAtTime(-6,t+.185);
         node.detune.linearRampToValueAtTime(0,t+.28)
       }else{
         node.detune.setValueAtTime(slide||6,t);node.detune.setTargetAtTime(0,t,.034)
       }
       d=Math.min(node.buffer.duration/node.playbackRate.value,d+(name==='bell'?1.8:.34))
     }
     amp.setValueAtTime(0,t);amp.linearRampToValueAtTime(v,t+.002);
     amp.setTargetAtTime(0,t+d*.82,Math.min(.12,d*.045));
     node.connect(gain);gain.connect(out);node.start(t);node.stop(t+d)
   }
   return {play,dispose(){dry.disconnect()}}
 }
 return {bank,create,roomOutput}
})();
