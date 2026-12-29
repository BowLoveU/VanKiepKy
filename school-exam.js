'use strict';
// The three challenges share one attempt. No cost is committed until a verdict.
const SchoolExam=(()=>{
 const seals=['Kim','Mộc','Thủy','Hỏa','Thổ'];
 const cycle=[0,2,1,3,4]; // Kim → Thủy → Mộc → Hỏa → Thổ → Kim
 const random=max=>Math.floor(Math.random()*max);
 const title=['Nhớ ấn','Cân linh khí','Phá trận'];
 const lengths=[6,3,5];
 function balancePuzzle(){
   const stones=Array.from({length:9},(_,i)=>i+1+9*random(2));
   const pool=stones.slice();
   let target=0;
   for(let i=0;i<lengths[1];i++)target+=pool.splice(random(pool.length),1)[0];
   return {stones,target}
 }
 function formation(){
   const path=[random(5)],moves=[];
   const change=1+random(lengths[2]-1);
   for(let i=0;i<lengths[2];i++){
     const forward=i===0||i!==change&&random(2)===0;
     const distance=1+random(2);
     moves.push((forward?'tiến ':'lùi ')+distance+' ô');
     path.push((path[i]+(forward?distance:-distance)+5)%5)
   }
   return {sequence:path.map(n=>cycle[n]),moves}
 }
 const tolerance=(stat,fame=0)=>Math.min(3,Math.floor((stat+Math.floor(Math.max(0,fame)/10))/10));
 function begin(name,grace,finish){
   if(dlg.open||!alive()||s.battle||s.outcome16||s.victory18)return;
   const owner=s,age=s.age;
   const code=[random(5)];
   for(let j=1;j<lengths[0];j++)code.push((code[j-1]+1+random(4))%5);
   const {stones,target}=balancePuzzle(),{sequence,moves}=formation();
   let phase=0,errors=0,peek=true,picks=[],hint='',stamp=0;
   function mistake(n){
     const step=picks.length;
     if(!phase)return n===code[step]?'':'Ấn thứ '+(step+1)+' là '+seals[code[step]]+', ngươi chọn '+seals[n]+'.';
     if(phase===1){
       if(step<lengths[1]-1)return '';
       const values=[...picks,n].map(i=>stones[i]),total=values.reduce((a,b)=>a+b);
       return total===target?'':values.join(' + ')+' = '+total+', '+(total>target?'thừa ':'thiếu ')+Math.abs(target-total)+' linh khí.'
     }
     return n===sequence[step+1]?'':'Từ '+seals[sequence[step]]+', '+moves[step]+' tới '+seals[sequence[step+1]]+', ngươi chọn '+seals[n]+'.'
   }
   modal='schoolExam';
   function renderStep(){
     const focusKey=document.activeElement?.dataset.exam,round=++stamp;
     function action(key,label,cls='',disabled=false){
       return '<button type="button" data-exam="'+key+'" class="'+cls+'"'+(disabled?' disabled':'')+'>'+label+'</button>'
     }
     const grid=(items,used=[])=>'<div class="examGrid">'+items.map((t,i)=>action(i,t,'',used.includes(i))).join('')+'</div>';
     const track=list=>'<div class="examTrack">'+list.map(t=>'<b>'+t+'</b>').join('')+'</div>';
     let body;
     if(!phase){
       body=peek?'<p>Nhớ sáu ấn từ trái sang phải, theo từng hàng. Khi sẵn sàng, che dãy ấn rồi gõ lại theo thứ tự.</p>'+track(code.map(i=>seals[i]))+action('hide','Đã nhớ · Che ấn','primary'):
         '<p>Gõ lại sáu ấn theo thứ tự ban đầu.</p>'+track(code.map((n,i)=>i<picks.length?seals[n]:'◇'))+grid(seals)
     }else if(phase===1){
       body='<p>Chọn ba viên đá khác nhau có tổng linh khí bằng <strong>'+target+'</strong>.</p>'+
         track([stones[picks[0]]??'?', '+', stones[picks[1]]??'?', '+', '?', '=', target])+grid(stones,picks)+(picks.length?action('undo','Chọn lại'):'')
     }else{
       const chain=cycle.map(i=>seals[i]).join(' → ')+' → Kim';
       body='<p>Tiến theo mũi tên, lùi ngược chiều. Vòng tương sinh khép kín.</p><p>'+chain+'</p>'+
         '<p aria-live="polite">Bước '+(picks.length+1)+'/5 · Từ <strong>'+seals[sequence[picks.length]]+'</strong>, <strong>'+moves[picks.length]+'</strong>.</p>'+
         track(sequence.map((n,j)=>j<=picks.length?seals[n]:'◇'))+grid(seals)
     }
     dlg.innerHTML='<section class="event33 schoolExam"><header><small>'+icon('hall')+esc(name)+'</small>'+ib('close','close','Rút lui')+'</header>'+
       '<h2>Ải '+(phase+1)+'/3 · '+title[phase]+'</h2><progress max="3" value="'+(phase+picks.length/lengths[phase])+'"></progress>'+
       '<section>'+body+'</section><p role="status">'+hint+(grace===errors?' Sai thêm một lần sẽ trượt.':' Còn '+(grace-errors)+' lần được phép sai.')+'</p><small>Đỗ hoặc trượt đều tốn 1 năm. Trượt mất tối đa 50 máu, còn ít nhất 1 máu.</small></section>';
     const board=dlg.querySelector('.schoolExam');
     board.addEventListener('click',e=>{
       const button=e.target.closest('button[data-exam]');
       if(!button||button.disabled||e.detail>1||round!==stamp||!dlg.open||modal!=='schoolExam'||s!==owner||s.age!==age)return;
       const key=button.dataset.exam;
       if(key==='hide')peek=false;
       else if(key==='undo')picks=[];
       else{
         const n=Number(key);
         if(!sane(n,phase===1?stones.length:seals.length))return;
         hint=mistake(n);
         if(hint){
           if(++errors>grace)return end(false);
           hint+=' Thử lại từ đầu ải.';
           picks=[];peek=true
         }else{
           picks.push(n);
           if(picks.length===lengths[phase]){
             if(++phase===3)return end(true);
             picks=[]
           }
         }
       }
       renderStep()
     });
     if(!dlg.open)dlg.showModal();
     dlg.scrollTop=0;
     (board.querySelector('[data-exam="'+focusKey+'"]:enabled')||board.querySelector('[data-exam]:enabled')).focus({preventScroll:true})
   }
   function end(win){
     stamp++;dlg.close();
     finish({win,loss:win?0:Math.min(50,Math.max(0,s.hp-1)),text:(win?'Qua cả ba ải.':'Dừng ở ải '+title[phase]+'. '+hint)+' Sai '+errors+' lần.'})
   }
   renderStep()
 }
 return {begin,tolerance}
})();
