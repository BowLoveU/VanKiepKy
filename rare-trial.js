'use strict';
const RareTrial=(()=>{
 const fee=1200,moves=7;
 let boards;
 // Breadth-first search from lights out visits each solvable board at its
 // shortest distance. Draw only from the last two layers, never an impossible grid.
 function pool(){
   if(boards)return boards;
   const seen=new Set([0]);
   let layer=[0];boards=[];
   for(let depth=1;depth<=moves;depth++){
     const next=[];
     for(const mask of layer)for(let i=0;i<16;i++){
       const board=SecretStudy.flip(mask,i);
       if(!seen.has(board)){seen.add(board);next.push(board)}
     }
     if(depth>=6)boards.push(...next);
     layer=next
   }
   return boards
 }
 function valid(x){
   const v=x.trial;
   return v===undefined||!!v&&sane(v.i,RareArts.arts.length)&&v.i>=4&&!x.ranks[v.i]&&
    sane(v.board,65536)&&v.board>0&&sane(v.moves,moves+1)&&v.moves>0
 }
 function draw(v,focus){
   modal='rareGrid';
   const name=RareArts.arts[v.i].name;
   dlg.innerHTML='<section class="secretPuzzle"><div class="spread"><h2>'+name+'</h2>'+ib('close','close','Để sau')+'</div>'+
    '<p>Tắt hết đèn. Chạm một ô để đảo sáng, tối của ô ấy và các ô kề trên, dưới, trái, phải.</p>'+
    '<div class="secretGrid">'+Array.from({length:16},(_,i)=>{
      const on=!!(v.board&(1<<i));
      return '<button data-do="rareFlip:'+i+'" aria-pressed="'+on+'" aria-label="Ô '+(i+1)+(on?' sáng':' tối')+'">'+(on?'◆':'◇')+'</button>'
    }).join('')+'</div><b role="status">Còn '+v.moves+' lượt</b><p>Đóng để giữ thế trận. Hết lượt mà đèn còn sáng, ngươi mất phí khai thông.</p></section>';
   if(!dlg.open){dlg.showModal();dlg.scrollTop=0}
   if(focus!==undefined)dlg.querySelectorAll('.secretGrid button')[focus].focus({preventScroll:true})
 }
 function start(i,confirm){
   if(!sane(i,RareArts.arts.length)||i<4||RareArts.rank(i))return;
   const owner=s,v=s.rareArts?.trial;
   if(v){if(v.i===i)draw(v);return}
   if(s.coin<fee)return;
   const warning='Khai phá thần thông có độ khó lớn, hãy cân nhắc phân bổ tài nguyên hợp lý';
   confirm('Khai thông '+RareArts.arts[i].name+'?',warning+'. Tắt hết đèn trong '+moves+' lượt. Phí '+fee+' linh thạch mỗi lần thử, kể cả khi thất bại. Đóng bảng để giữ thế trận.','Khai thông',()=>{
     if(s!==owner||!RareArts.available()||!RareLibrary.active()||s.rareArts?.trial||RareArts.rank(i)||s.coin<fee)return;
     const options=pool(),board=options[Math.floor(Math.random()*options.length)];
     s.coin-=fee;
     const x=RareArts.state();
     x.trial={i,board,moves};
     save();render();draw(x.trial)
   })
 }
 function press(i){
   const x=s.rareArts,v=x?.trial;
   if(!dlg.open||modal!=='rareGrid'||!v||!sane(i,16))return;
   v.board=SecretStudy.flip(v.board,i);v.moves--;
   if(v.board&&v.moves){save();draw(v,i);return}
   delete x.trial;dlg.close();
   const name=RareArts.arts[v.i].name;
   if(!v.board){
     while(x.ranks.length<RareArts.arts.length)x.ranks.push(0);
     x.ranks[v.i]=1
   }
   const result=v.board?'Còn '+v.board.toString(2).replace(/0/g,'').length+' đèn sáng. Hãy thử tắt từng hàng từ trên xuống.':'Đã học '+name+'. Chọn làm chiêu chính hoặc dự phòng.';
   log('Khai thông · '+name,result+' −'+fee+' linh thạch.');
   save();render();notify(result)
 }
 return {valid,start,press,fee,pool}
})();
