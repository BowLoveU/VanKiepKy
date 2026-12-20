const memoriesOfLife=[
 ['Đèn không tắt',[0,8],'Tự cứu khi sinh lực cạn, hồi 60% máu.'],
 ['Bát trà bên hiên',[1,4,9,16,24],'Hồi đầy sinh lực và nhận 2 linh đan.'],
 ['Ngọc bội phi thăng',[2,13,21],'Nhận 43 tu vi và 4 ngộ tính.'],
 ['Ấn cũ của người thầy',[5,17,19],'Tăng 3 ngộ tính và 4 công lực. Khi ở Tứ Châu, nhận thêm 25 công trạng nếu đã nhập môn.'],
 ['Cánh buồm gấm',[10,12,20,25],'Nhận 104 linh thạch, thêm 5 sen và 5 quặng nếu ở Tứ Châu hoặc trên biển.'],
 ['Mặt gương vỡ',[6,14,22],'Đổi 25 sinh lực và 3 công đức lấy 16 công lực.'],
 ['Sợi tơ đồng tâm',[3,7,11,15,18,23],'Tăng 3 công đức và thắt chặt tình nghĩa với mọi người.'],
 ['Mảnh trăng đầu tiên',null,'Nhận 13 tu vi và 20 linh thạch sau khi đã sống trọn một kiếp.']
];
function echoesOpen(i){
 const ids=memoriesOfLife[i][1];return ids?ids.some(n=>meta.unlocked?.includes(n)||meta.book.some(x=>x.n===n)):meta.lives>0
}
function echoActive(){return Number.isInteger(s?.carry)&&s.carry>=0&&s.carry<8&&!s.spent}
function echoWrite(){
 if(!echoActive()||!s.carry||!alive()||s.battle||(s.carry===5&&s.hp<=25))return;
 const k=s.carry;let e={};
 if(k===1)e={hp:s.max,pill:2};
 if(k===2)e={xp:85,mind:4};
 if(k===3){e={mind:3,atk:4};if(wMode()&&Guild.rank())Guild.credit(25)}
 if(k===4)e=s.campaign?{coin:130,ore:5,herb:5}:{coin:130};
 if(k===5)e={hp:-25,good:-3,atk:16};
 if(k===6){
  e={good:3};if(wMode())for(let j=0;j<8;j++)Folk.bond(j,16);else if(seaMode())s.sea.friends=s.sea.friends.map(n=>n+2);else Object.assign(e,{kha:2,mien:2});
 }
 if(k===7)e={xp:25,coin:25};
 s.spent=true;log(memoriesOfLife[k][0],memoriesOfLife[k][2]+' • '+apply(e));save();chime(1);dlg.close();render();notify('Đã dùng tín vật tiền kiếp');
}
function echoModal(){
 let choosing=mode==='setup',archive=mode==='home'||(mode==='play'&&!alive());
 const which=choosing?draft.carry:s?.carry;
 let list=memoriesOfLife.map(([n,ids,v],i)=>{
  const can=echoesOpen(i);
  let txt=can?v:'Mở bằng kết cục '+(ids?ids.map(n=>n+1).join(', '):'bất kỳ');
  return card('carry:'+i,(can?'':icon('lock')+' ')+n,txt,which===i,!can||!choosing)
 }).join('');
 const note=choosing?'Chọn một tín vật. Bấm lại để bỏ chọn.':archive?'Hoàn thành một kiếp để chọn một tín vật khi tạo nhân vật mới.':'Tín vật chỉ có thể dùng một lần trong kiếp này. Dùng ngoài trận và không mất năm.';
 let body=`<div class="col"><p class="preview">${note}</p><div class="endGrid">${list}</div>`;
 if(!choosing&&!archive&&which!=null&&which>=0)body+=btn('invoke',s.spent?'Đã dùng tín vật':which===0?'Tự kích hoạt khi cạn máu':s.battle?'Hãy đợi giao đấu kết thúc':which===5&&s.hp<=25?'Cần hơn 25 máu':'Dùng '+memoriesOfLife[which][0],'leaf','primary',!echoActive()||!which||!!s.battle||which===5&&s.hp<=25);
 if(choosing)body+=btn('close','Xác nhận','','primary');
 modal='echo';dlg.innerHTML=`<div class="spread modalHead"><h2>Tín vật tiền kiếp</h2>${ib('close','close','Đóng')}</div>${body}</div>`;
 if(!dlg.open)dlg.showModal()
}
function echoGo(id,i){
 if(id==='echo'){echoModal();return true}
 if(id==='carry'){if(mode==='setup'&&echoesOpen(i)){draft.carry=draft.carry===i?-1:i;render();echoModal()}return true}
 if(id==='invoke'){echoWrite();return true}
 return false;
}
// Independent Web Audio buses. UI and combat never draw from the game's random sequence.
const Soundscape=(()=>{
 // Each bar has eight eighth notes. Digits are pentatonic degrees, '-' holds, '.' rests.
 // Four bars introduce the motif, four answer it, four develop it, then four resolve it.
 const songs=[
  ['Mây qua núi cũ',261.63,76,'xiao','0210014304320210',[
   '2-354-32','1--23-2.','0-125-43','2---1-0.',
   '2-356-53','4--54-2.','3-456-75','6---5-3.',
   '5-67.865','4--32-45','3-21.235','2--31-2.',
   '2-354-32','1--23-5.','4-321-20','0----...']],
  ['Mưa rơi Bến Vân',220,72,'qin','0120124302410120',[
   '3.2-1.2.','3-53.2.1','0--12.31','2-1-0-..',
   '1.3-4.3.','2-42.32.','4--56.54','3---2.1.',
   '5.6-7.65','4-64.5.3','2--34.32','1-32.1..',
   '3.2-1.2.','3-65.3.2','1--23.10','0----...']],
  ['Đèn hội đêm xuân',293.66,104,'zheng','0231024323400230',[
   '0.235.32','3-4.53.2','2.345.65','3-21.2..',
   '0.235.67','6-5.43.5','4.565.43','2-31.0..',
   '2.456.56','3.567.87','4-65.4.3','5.432.35',
   '0.235.32','3-5.65.3','2.321.20','0---5.0.']],
  ['Vọng nguyệt',196,64,'erhu','0420014203210420',[
   '7---65.3','4--5.6-5','3---2.31','2---0-..',
   '5---67.8','6--5.4-5','4---3.21','3---2-..',
   '0--12-35','3---4.56','7--65-43','2---3-5.',
   '7---65.3','4--5.6-4','3--21-20','0-----..']],
  ['Kiếm khí Trường Phong',246.94,96,'zheng','0321034302340320',[
   '0.23.532','3-56.5.3','2.35.653','2--31.0.',
   '0.23.567','5-67.6.5','4.56.875','3--53.2.',
   '0-5.3-50','2-6.4-62','3-7.5-73','4.65.432',
   '0.23.532','3-56.8.6','5.432.10','0---5.0.']]
 ];
 const degrees=[0,2,4,7,9,12,14,16,19];
 const voices={
   qin:{harmonics:[1,.43,.19,.10,.06],attack:.013,decay:.24,level:.15,bend:-13},
   zheng:{harmonics:[1,.53,.27,.13,.07,.035],attack:.009,decay:.18,level:.145,bend:-10},
   xiao:{harmonics:[1,.13,.23,.045,.023],attack:.078,decay:.83,level:.123,bend:-24,vibrato:9},
   erhu:{harmonics:[1,.38,.22,.11,.06,.025],attack:.095,decay:.76,level:.106,bend:-17,vibrato:14}
 };
 const scenes={
   still:{pace:.88,bass:0,pulse:0},
   road:{pace:1,bass:.64,pulse:0},
   lively:{pace:1.12,bass:.82,pulse:.45},
   duel:{pace:1.38,bass:1,pulse:1}
 };
 const volumeKey='vankiepky.volume';
 let selected=-1,clock,bus,master,effects,volume=75;
 try{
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
    songs.map(([name],i)=>`<option value="${i}" ${i===selected?'selected':''}>${name}</option>`).join('')
 }
 function select(id){
   if(!sane(id+1,songs.length+1)||id===selected)return selected;
   clearTimeout(clock);
   if(bus){
     const old=bus;old.gain.setTargetAtTime(.00001,ctx.currentTime,.045);
     setTimeout(()=>old.disconnect(),300);bus=null
   }
   selected=id;
   if(id>=0)play(id);
   return selected
 }
 function scene(){
   if(mode!=='play'||!s)return scenes.still;
   if(s.battle)return scenes.duel;
   const tab=Desk.currentTab();
   if(['haven','train','journal','end','study','oath','heart'].includes(tab))return scenes.still;
   if(['market','guild','work','deep','event'].includes(tab))return scenes.lively;
   return scenes.road
 }
 function instrument(voice,wave,freq,time,length,accent,out){
   const {attack,decay,level,bend,vibrato}=voice;
   const osc=ctx.createOscillator(),g=ctx.createGain();
   const peak=level*accent,release=time+length;
   osc.setPeriodicWave(wave);
   osc.frequency.value=freq;
   osc.detune.setValueAtTime(bend,time);
   osc.detune.linearRampToValueAtTime(0,time+attack);
   if(vibrato&&length>.24){
     const span=length-attack-.005;
     const curve=Float32Array.from({length:32},(_,i)=>{
       const part=i/31;
       return vibrato*Math.min(1,part*3)*(1-part)*Math.sin(2*Math.PI*4.8*span*part)
     });
     osc.detune.setValueCurveAtTime(curve,time+attack+.005,span)
   }
   g.gain.setValueAtTime(.0001,time);
   g.gain.exponentialRampToValueAtTime(peak,time+attack);
   g.gain.exponentialRampToValueAtTime(peak*decay,release);
   g.gain.exponentialRampToValueAtTime(.0001,release+(vibrato ? .18 : .29));
   osc.connect(g);g.connect(out);osc.start(time);osc.stop(release+.30)
 }
 function play(id){
   try{
     audio();
     const mixer=bus=ctx.createGain();
     mixer.gain.value=document.hidden?0:.70;
     mixer.connect(master);
     const strings=ctx.createGain(),drums=ctx.createGain(),space=ctx.createBiquadFilter();
     strings.connect(mixer);drums.connect(mixer);
     space.type='lowpass';space.frequency.value=1850;space.Q.value=.2;
     strings.connect(space);
     for(const [seconds,level] of [[.13,.14],[.28,.075]]){
       const reflection=ctx.createDelay(),returnGain=ctx.createGain();
       reflection.delayTime.value=seconds;returnGain.gain.value=level;
       space.connect(reflection);reflection.connect(returnGain);returnGain.connect(mixer)
     }
     const waves={};
     for(const [name,voice] of Object.entries(voices)){
       waves[name]=ctx.createPeriodicWave(new Float32Array(voice.harmonics.length+1),Float32Array.of(0,...voice.harmonics))
     }
     const [,base,bpm,lead,bass,score]=songs[id];
     const note=(name,degree,time,length,accent,octave=0)=>{
       const freq=base*2**(degrees[degree]/12+octave);
       instrument(voices[name],waves[name],freq,time,length,accent,strings)
     };
     let position=0,next=ctx.currentTime+.065,eighth=30/(bpm*scene().pace);
     function tick(){
       if(bus!==mixer)return;
       const now=ctx.currentTime;
       if(!document.hidden&&ctx.state==='running'){
         if(next<now)next=now+.035;
         const setting=scene();
         while(next<now+.15){
           const beat=position%8,bar=Math.floor(position/8),index=bar%score.length;
           const line=score[index],degree=line[beat],root=Number(bass[index]);
           eighth+=(30/(bpm*setting.pace)-eighth)*.42;
           // The lead changes hands for the reply and the developed phrase.
           const melody=index<4||index>=12?lead:index<8?(lead==='xiao'?'qin':'xiao'):(lead==='erhu'?'xiao':'erhu');
           if(degree!=='.'&&degree!=='-'){
             let hold=1;
             while(line[beat+hold]==='-')hold++;
             const accent=beat===0?1:beat%2===0?.86:.73;
             const delay=beat%2===1&&setting!==scenes.duel?.012:0;
             note(melody,Number(degree),next+delay,eighth*(hold-.16),accent)
           }
           if(beat===0)note('qin',root,next,3.2*eighth,.53,-1);
           if(beat===4&&setting.bass)note('qin',root,next,2*eighth,.52*setting.bass,-1);
           if(beat===(bar%2===0?6:7)&&degree==='.'){
             const response=[2,3,1,0][(bar+Math.floor(bar/score.length))%4];
             note('zheng',response,next,1.3*eighth,.35,-1)
           }
           if(beat===2&&setting!==scenes.duel&&bar%4===1){
             note('erhu',root,next,4.8*eighth,.25,-1)
           }
           if(setting.pulse&&beat===0){
             tone(104,53,.24,.105*setting.pulse,next,drums);
             tone(275,144,.088,.031*setting.pulse,next+.006,drums)
           }
           if(setting.pulse&&(beat===4||(setting===scenes.duel&&beat===(bar%2===0?3:7)))){
             tone(beat===4?89:245,beat===4?51:125,.13,.065*setting.pulse,next,drums)
           }
           position++;next+=eighth
         }
       }else next=now+.065;
       clock=setTimeout(tick,document.hidden?300:55)
     }
     tick()
   }catch{
     bus?.disconnect();bus=null;selected=-1;
     notify('Thiết bị không hỗ trợ nhạc nền.')
   }
 }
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
 document.addEventListener('visibilitychange',()=>{
   if(bus)bus.gain.setTargetAtTime(document.hidden?0:.70,ctx.currentTime,.025)
 });
 return {effect,chime,options,select,syncEffects,setVolume,volume:()=>volume,current:()=>songs[selected]?.[0]}
})();
