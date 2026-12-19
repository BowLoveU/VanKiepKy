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
 const songs=[
  ['Mây qua núi cũ',261.63,.46,[0,3,1,2],null],
  ['Mưa rơi Bến Vân',220,.54,[1,4,2,0],['5.3.21..2.43.1..','3.5.67.5..32.3..','2.43.2.1.0..1.3.','5.32.1..2.1.0...']],
  ['Đèn hội đêm xuân',293.66,.31,[0,2,3,4],['0235.4356543.2.1','2356.7653432.3..','5678.675.4323.1.','02.31.235432.0..']],
  ['Vọng nguyệt',196,.62,[2,0,3,1],['7...65.3..2.3...','4.5.76..5..3..2.','3.2..1.02..4..3.','6.5..3.21...0...']],
  ['Kiếm khí Trường Phong',246.94,.26,[0,0,3,1],['0.30.50.3.60.53.','1.41.61.4.71.64.','2.52.72.5.82.75.','3.53.65.43.21.0.']]
 ];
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
 function play(id){
 try{
  audio();const mixer=bus=ctx.createGain();mixer.gain.value=.70;mixer.connect(master);
  const [,base,step,bass,melody]=songs[id];
  const notes=[0,2,4,7,9,12,14,16,19,21,24];
  const phrases=[[2,3,4,-1,3,2,1,-1,0,-1,2,3,4,-1,-1,-1],[3,5,6,5,4,-1,2,-1,1,2,3,-1,2,-1,-1,-1],[4,5,7,-1,6,5,3,2,3,-1,5,-1,4,-1,-1,-1],[3,4,2,-1,1,0,1,-1,2,1,0,-1,0,-1,-1,-1]];
  let index=0,next=ctx.currentTime+.1;
  function pluck(freq,time,duration,amp){
   for(let h=1;h<4;h++){
    const a=ctx.createOscillator(),g=ctx.createGain();a.frequency.value=freq*h*(1+.0004*h);a.type='sine';
    g.gain.setValueAtTime(.0001,time);g.gain.linearRampToValueAtTime(amp/(h*h),time+.028);g.gain.exponentialRampToValueAtTime(.0001,time+duration/h);
    a.connect(g);g.connect(mixer);a.start(time);a.stop(time+duration+.05)
   }
  }
  function phrase(){
   if(bus!==mixer)return;
   if(document.hidden){next=ctx.currentTime+.15;clock=setTimeout(phrase,800);return}
   if(next<ctx.currentTime)next=ctx.currentTime+.06;
   if(next<ctx.currentTime+1){
    const seq=melody?[...melody[index%4]].map(n=>n==='.'?-1:+n):phrases[index%4];
    seq.forEach((n,i)=>{if(n>=0)pluck(base*2**(notes[n]/12),next+step*i,step*5,.14)});
    [0,4,8,12].forEach((n,i)=>pluck(base/2*2**(notes[bass[(i+index)%4]]/12),next+step*n,step*8,.11));
    if(id===3||id===1)pluck(base*2**(notes[bass[index%4]]/12),next+step*7,step*8,.065);
    if(id===4)for(const beat of [0,3,6,8,11,14])tone(115,48,.18,.21,next+step*beat,mixer);
    index++;next+=16*step
   }
   clock=setTimeout(phrase,480)
  }
  phrase()
 }catch{selected=-1;notify('Thiết bị không hỗ trợ nhạc nền.')}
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
 return {effect,chime,options,select,syncEffects,setVolume,volume:()=>volume,current:()=>songs[selected]?.[0]}
})();
