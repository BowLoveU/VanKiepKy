'use strict';
// Independent Web Audio buses. UI and combat never draw from the game's random sequence.
const Soundscape=(()=>{
 const songs=MountainScore.tracks;
 const themeKey='vankiepky.theme',volumeKey='vankiepky.volume';
 const freshBattles=new WeakSet();
 let selected=0,master,effects,volume=75,bank,room,active,started=false,duel=null,resumeBar=0;
 try{
   const saved=localStorage.getItem(themeKey);
   if(saved!==null&&/^(?:-1|[0-4])$/.test(saved))selected=Number(saved);
   const stored=localStorage.getItem(volumeKey);
   if(stored!==null&&/^\d+$/.test(stored)&&Number(stored)<=100)volume=Number(stored)
 }catch{}
 function audio(){
   if(!ctx){
     ctx=new AudioContext();
     master=ctx.createGain();master.gain.value=volume/100;
     const limiter=ctx.createDynamicsCompressor();
     limiter.threshold.value=-10;limiter.knee.value=10;limiter.ratio.value=6;
     master.connect(limiter);limiter.connect(ctx.destination);
     effects=ctx.createGain();effects.gain.value=sound?2.6:0;effects.connect(master)
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 }
 function setVolume(value){
   if(!sane(value,101))return volume;
   volume=value;
   if(master)master.gain.setTargetAtTime(volume/100,ctx.currentTime,.02);
   try{localStorage.setItem(volumeKey,String(volume))}catch{}
   return volume
 }
 function syncEffects(){
   if(effects)effects.gain.setTargetAtTime(sound?2.6:0,ctx.currentTime,.015)
 }
 function options(){
   return `<option value="-1" ${selected===-1?'selected':''}>Tắt nhạc nền</option>`+
    songs.map(({name},i)=>`<option value="${i}" ${i===selected?'selected':''}>${name}</option>`).join('')
 }
 function scene(){
   if(mode!=='play'||!s)return 'still';
   if(duel){
     if(duel.boss||duel.tag==='sky'||['seal','tower','last'].includes(duel.type))return 'boss';
     return s.hp*3<=s.max||duel.hp*3<=duel.max?'peril':'duel'
   }
   const tab=Desk.currentTab();
   if(['haven','train','journal','end','study','oath','heart'].includes(tab))return 'still';
   return ['market','guild','work','deep','event'].includes(tab)?'lively':'road'
 }
 function stop(){
   if(!active)return;
   const old=active;
   active=null;clearTimeout(old.timer);
   old.bus.gain.setTargetAtTime(0,ctx.currentTime,.043);
   setTimeout(()=>{old.bus.disconnect();old.ensemble.dispose()},320)
 }
 function start(cue){
   stop();
   if(!started||selected<0||document.hidden)return;
   try{
     audio();
     bank??=SilkEnsemble.bank(ctx);
     room??=SilkEnsemble.roomOutput(ctx,bank,master);
     const bus=ctx.createGain();
     bus.gain.value=.70;bus.connect(room);
     const ensemble=SilkEnsemble.create(ctx,bank,bus,true);
     const song=duel?MountainScore.battle:songs[selected];
     const player=active={bus,ensemble,song};
     let bar=duel?Math.floor(duel.turn/2)%32:resumeBar;
     let at=ctx.currentTime+.065;
     if(cue){
       const entry=MountainScore.cue(cue);
       for(const [name,key,offset,d,v,x] of entry.events)ensemble.play(name,key,at+offset,d,v,x);
       at+=entry.duration
     }
     let pending=[],cursor=0;
     function tick(){
       if(active!==player)return;
       const now=ctx.currentTime;
       if(ctx.state==='running'){
         // Skip late notes after a stalled frame instead of stacking a whole chord.
         const limit=now+.22;
         if(at<now-.25&&cursor===pending.length)at=now+.045;
         while(true){
           if(cursor===pending.length){
             if(at>=limit)break;
             const measure=MountainScore.measure(song,bar,scene());
             if(!duel)resumeBar=bar;
             bar=(bar+1)%32;
             pending=measure.events.map(([name,key,offset,...args])=>[name,key,at+offset,...args]);
             at+=measure.duration;cursor=0
           }
           const event=pending[cursor];
           if(event[2]>=limit)break;
           if(event[2]>=now-.04)ensemble.play(...event);
           cursor++
         }
       }
       player.timer=setTimeout(tick,72)
     }
     tick()
   }catch{
     stop();selected=-1;notify('Thiết bị không hỗ trợ nhạc nền.')
   }
 }
 function select(id){
   if(!sane(id+1,songs.length+1)||id===selected)return selected;
   selected=id;resumeBar=0;
   try{localStorage.setItem(themeKey,String(id))}catch{}
   started=true;
   if(!duel||!active||id<0)start();
   return selected
 }
 function sync(){
   const battle=mode==='play'&&s?.battle||null;
   if(duel===battle)return;
   duel=battle;
   const opening=duel&&freshBattles.delete(duel);
   start(opening?'start':null)
 }
 function settle(b){
   if(duel!==b||s?.battle===b)return;
   duel=null;
   start(b.hp===0?'win':'loss')
 }
 function unlock(){
   if(!started){
     started=true;
     start()
   }else if(ctx?.state==='suspended'&&active)ctx.resume().catch(()=>{})
 }
 document.addEventListener('click',unlock,true);
 document.addEventListener('keydown',unlock,true);
 document.addEventListener('visibilitychange',()=>{
   if(document.hidden)stop();
   else if(!active)start()
 });
 function tone(start,end,duration,volume,t,out,type='sine'){
   const osc=ctx.createOscillator(),g=ctx.createGain();osc.type=type;
   osc.frequency.setValueAtTime(start,t);osc.frequency.exponentialRampToValueAtTime(end,t+duration);
   g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+duration);
   osc.connect(g);g.connect(out);osc.start(t);osc.stop(t+duration+.01)
 }
 function effect(kind){
   if(!sound||document.hidden)return;
   try{
     audio();
     const t=ctx.currentTime,play=(a,b,d,v,delay=0,type)=>tone(a,b,d,v,t+delay,effects,type);
     if(kind==='tab'){play(560,625,.09,.035);play(850,900,.14,.02,.035)}
     else if(kind==='click')play(830,315,.065,.035,0,'triangle');
     else if(kind==='stone'){for(let i=0;i<3;i++)play(330+90*i,90,.15,.075,i*.16,'triangle')}
     else if(kind==='pill'){play(490,740,.15,.035);play(735,990,.2,.025,.08)}
     else{
       play(1250,95,.16,.025,0,'triangle');
       if(kind==='miss')return;
       play(kind==='enemy'?160:235,50,.22,.095,.09,'triangle');
       play(1560,1240,.18,.021,.09);
       if(kind==='crit'){play(2420,1970,.42,.032,.1);play(90,38,.35,.11,.11)}
     }
   }catch{sound=false}
 }
 function chime(start){
   if(!sound||document.hidden)return;
   try{
     audio();
     [330,495,660,990].slice(0,start?4:1).forEach((freq,i)=>{
       tone(freq,freq,.65,.038,ctx.currentTime+.12*i,effects)
     })
   }catch{sound=false}
 }
 document.addEventListener('click',e=>{
   const b=e.target.closest?.('button:enabled');if(!b||b.dataset.do==='sound')return;
   effect(/^(tab-|hallPage|viewMap|hvPage|vbStock|fatePath)/.test(b.dataset.do||'')?'tab':'click')
 });
 return {effect,chime,options,select,sync,syncEffects,settle,enter:b=>freshBattles.add(b),setVolume,volume:()=>volume,current:()=>active?.song.name}
})();
