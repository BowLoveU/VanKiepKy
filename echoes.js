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
// Original pentatonic theme, generated offline with Web Audio.
let musicOn=false,musicClock,mixer;
function toggleTheme(){
 musicOn=!musicOn;
 if(!musicOn){clearTimeout(musicClock);if(mixer&&ctx)mixer.gain.setTargetAtTime(.00001,ctx.currentTime,.12);return}
 try{
  ctx??=new AudioContext();ctx.resume();mixer=ctx.createGain();mixer.gain.value=.24;mixer.connect(ctx.destination);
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
   if(!musicOn)return;
   if(document.hidden){next=ctx.currentTime+.15;musicClock=setTimeout(phrase,800);return}
   if(next<ctx.currentTime)next=ctx.currentTime+.06;
   if(next<ctx.currentTime+1){
    const seq=phrases[index%4],step=.46;
    seq.forEach((n,i)=>{if(n>=0)pluck(261.6256*2**(notes[n]/12),next+step*i,2.4,.14)});
    [0,4,8,12].forEach((n,i)=>pluck(130.8128*2**(notes[[0,3,1,2][(i+index)%4]]/12),next+step*n,3.8,.11));
    index++;next+=16*step
   }
   musicClock=setTimeout(phrase,480)
  }
  phrase()
 }catch{musicOn=false;notify('Thiết bị không hỗ trợ nhạc nền.')}
}
