'use strict';
// One character per eighth note, '-' ties, '.' leaves space for a reply.
// Chords use semitone offsets, independent of the pentatonic melody.
const MountainScore=(()=>{
 const major=[0,2,4,7,9],minor=[0,3,5,7,10];
 const tracks=[
  {name:'Hạc trắng qua đèo',bpm:82,root:62,scale:major,
   bridge:['.56-8756','532-1.23','4-5.6753','2---3.12','0-125-43','2-345.67','8-65.321','3----.12'],
   lead:['zheng','xiao','erhu','zheng'],chords:[0,-5,-3,-8,-5,-3,-10,0],
   lines:['3-456-53','2--.12-3','4-3.2012','3----.01','2-354-32','1-23.121','0-1.32-1','0-----..',
          '5--67-86','7-5.3256','4-65.432','3----.23','5-658-76','5-32.123','4-3.2121','0---..13']},
  {name:'Mưa trên hồ Dạ Bích',bpm:108,root:57,scale:minor,
   bridge:['.3.2.0','1.2321','0-1.35','4--3.2','1-0.13','4.6-54','32.132','0----.'],
   lead:['qin','erhu','yangqin','xiao'],chords:[0,-4,-2,-5,3,-2,-5,0],
   lines:['0.35-4','3--.21','0-1.23','2--...','1-235-','4-3.21','2.310-','0---..',
          '5--.67','8-765-','4-3.45','3----2','1.2356','7-5.43','2--132','0---..']},
  {name:'Đèn hoa bến Sa Vân',bpm:112,root:60,scale:major,
   bridge:['.5.5.356','8.76.565','43.6.532','3.2.1-01','2.35.657','8-65.321','45.6.543','2--.1.23'],
   lead:['pipa','dizi','yangqin','pipa'],chords:[0,-5,-3,0,-8,-5,-10,0],
   lines:['235.53.2','1-0.12.3','4.654.32','3--.2.01','2.352.35','6-53.212','3.214-32','0--.0.12',
          '5.678-76','5-3.2356','7.56.543','2--13.23','4-656.53','2.321.01','2.354-21','0---.012']},
  {name:'Tĩnh tọa giữa biển sao',bpm:62,root:59,scale:minor,
   bridge:['.35-4-32','1--.3---','4--6--54','3----.21','0---1-23','4--.65-4','3--21.2-','0------.'],
   lead:['erhu','bell','xiao','qin'],chords:[0,3,-2,-5,-9,-2,-5,0],
   lines:['.35--4--','3---.21-','0--.12-3','2-----..','1--35--6','4--.32-1','2---1.2-','0-----..',
          '5--67---','8---.76-','5--.4-35','6----...','7--5.32-','1--.23-4','3---12-1','0----...']},
  {name:'Ngự kiếm đón bình minh',bpm:138,root:62,scale:minor,
   bridge:['5-35-7','6.54-3','2-345-','3--123','5.678-','76.754','32.123','0---..'],
   lead:['ruan','dizi','erhu','pipa'],chords:[0,-2,-4,-5,3,-2,-5,0],
   lines:['035-32','1-23.2','01.235','3--.23','5.6565','43.213','2-3121','0--.03',
          '5-678-','765.35','4-3235','6---.5','3-4567','5-32.1','23.421','0---..']}
 ];
 const battle={name:'Lôi đình phá trận',bpm:136,root:50,scale:minor,
  bridge:['5--.3.57','8.785.32','4--.4.64','3.531-23','1.35.357','6--4.643','2.32.123','0---.035'],
  lead:['pipa','erhu','horn','dizi'],chords:[0,0,-2,-5,-4,-2,-5,0],
  lines:['5.55.357','8--76.53','4.64.643','2--3.123','5-78.765','4.56.432','3.123-21','0---.035',
         '8-78.578','9-876-53','4.644356','8--.76.5','7.57.875','6-43.234','3.53.213','0--.0356']};
 function degree(song,index){
   return song.root+song.scale[(index%5+5)%5]+12*Math.floor(index/5)
 }
 // Capture a bar as short events. Only the scheduler touches real time.
 function measure(song,bar,scene){
   const duel=song===battle,fiery=scene==='boss'||scene==='peril';
   const part=Math.floor(bar/8)%4,idx=bar%8,line=part===2?song.bridge[idx]:song.lines[idx+(part===1?8:0)];
   const size=line.length,beat=30/song.bpm,events=[];
   const bass=song.root+song.chords[idx]-12,head=song.lead[part];
   const still=scene==='still',dance=scene==='lively',rise=part===1||part===2;
   function add(voice,key,at,length,level,pan=0,bend=0){
     events.push([voice,key,at*beat,length*beat,level,pan,bend])
   }
   const hit=(voice,at,v,pitch=0,pan=0)=>add(voice,pitch,at,.25,v,pan);
   const phrase=(voice,text,volume,pan,shift=0)=>{
     for(let i=0;i<size;i++){
       const step=Number(text[i]);
       if(!Number.isInteger(step))continue;
       let duration=1;
       while(text[i+duration]==='-')duration++;
       const key=degree(song,step)+shift;
       const lift=voice==='zheng'&&duration>1&&step%5===4;
       const accent=volume*(i===0?1:i%2?.8:.92);
       const grace=duration>=2&&i>0&&(idx+part+i)%3===0;
       if(grace)add(voice,degree(song,step-1)+shift,i-.24,.22,accent*.48,pan);
       add(voice,key,i+(i%2&&!duel?.032:0),duration*.98,accent,pan,lift?-138:grace?-69:0);
       if(voice==='pipa'&&duration>1)for(let k=1;k<duration*2-1;k++)add(voice,key,i+k/2,.4,accent*(k%2?.38:.53),pan)
     }
   };
   phrase(head,line,head==='bell'?.75:1.04,-.08,duel&&head==='horn'?-12:0);
   if(duel){
     const urgent=fiery||rise;
     // A 3+3+2 ostinato against the downbeat of the war drums.
     for(const i of [0,1.5,3,4.5,6,7]){
       add('ruan',bass+12+(i%3?7:0),i,.68,i%3?.42:.78,-.44);
       if(urgent)add('strings',bass+12,i,.72,.77,.25)
     }
     add('horn',bass,0,2.7,.95,.16);
     if(idx%2===0||urgent)add('horn',bass+7,3,1.85,.68,.26);
     if(part===2||fiery)phrase('zheng',line,.56,.49,12);
     for(const i of [0,3,6])hit('war',i,i===0?1.12:.82,i===3?3:0);
     for(const i of (urgent?[1,2,3.5,4,5.5,7]:[2,4,7]))hit('tang',i,i%2?.47:.77,i%2?3:-1,.23);
     for(let i=0;i<8;i++)hit('sand',i+.48,i%2?.28:.51,0,-.29);
     if(idx%4===0)hit('cymbal',0,.82);
     if(idx===4)hit('gong',0,.62);
     if(idx%4===3)for(let i=0;i<6;i++)hit('rim',6+i/3,.27+.10*i,i,-.27)
   }else{
     const quiet=song===tracks[3],moon=song===tracks[1],kite=song===tracks[4],feast=song===tracks[2];
     const air=quiet||moon?'sheng':'strings';
     add(air,bass,0,size*.98,quiet?.81:.94,.24);
     add('strings',bass+7,.06,size*.91,rise?.62:.43,-.3);
     if(quiet||rise||!feast)add('strings',bass-12,0,size*.97,rise?.96:.69,0);
     if(part===3&&idx%2===0)add('sheng',bass+12,.38,size*.8,.63,.36);
     if(head==='zheng'&&idx%4===0){
       add('xiao',degree(song,3)-12,.24,size*.83,.56,.33,-92);
       add('zheng',degree(song,5),size-1.43,1,.32,.36,-138)
     }
     // The answering instrument enters the gaps rather than doubling every note.
     if(idx%2===1||part===2){
       const answer=(moon||quiet)?'zheng':feast?'pipa':'yangqin';
       const fall=idx===7?[3,1,0]:[2,3,5];
       fall.forEach((n,i)=>add(answer,degree(song,n),size-2+i*.63,1.6,.34+i*.07,.41))
     }
     const pattern=quiet?[0,3,5]:moon?[0,2,3,5]:kite?[0,1,2,3,4,5]:feast?[0,1.5,3,4,5.5,7]:[0,2,3,4,6];
     const arp=moon?'yangqin':kite?'pipa':feast?'ruan':'qin';
     const voicing=idx%2?[0,12,7,0,7,12]:[0,7,12,7,12,7];
     pattern.forEach((at,k)=>{
       const high=part===2&&k===2;
       add(arp,bass+voicing[k]+(high?12:0),at,quiet?3.7:1.9,(k===0?.76:.44)*(still?.83:1),-.38)
     });
     if(rise&&idx%2===0)add(quiet?'erhu':'xiao',degree(song,Number(line.match(/\d/)[0]))-12,.16,size*.77,.46,.34,-64);
     if(idx%4===0&&!feast) add('bell',degree(song,idx===0?5:8),.07,3,.47,.53);
     if(idx===7&&(part%2||kite)){
       [0,1,2,3,4,5,6,7,8].forEach((n,i)=>add('zheng',degree(song,n),size-1.78+i*.16,1,.19+i*.04,-.46+i*.1))
     }
     if(kite||feast||dance||rise&&!quiet&&!still){
       const strength=(kite||feast?1:.53)*(still?.56:1);
       hit(kite?'war':'tang',0,.58*strength);
       hit('tang',size/2,.41*strength,2,.21);
       if(kite||feast)hit('rim',size-1,.4*strength,3,.32);
       for(let i=1;i<size;i+=2)hit('sand',i,.47*strength,0,.34);
       if(feast||dance)for(const i of [1.5,size/2+1])hit('wood',i,.5*strength,i===1.5?0:-3,-.22)
     }
   }
   return {duration:beat*size,events:events.sort((a,b)=>a[2]-b[2])}
 }
 function cue(kind){
   const events=[];
   const add=(name,n,t,d,v,x=0)=>events.push([name,n,t,d,v,x]);
   if(kind==='start'){
     add('gong',0,0,1,.88);add('war',0,0,1,.92);
     [50,57,62,65,69,72,74,77].forEach((n,i)=>add('zheng',n,.055*i,.48,.37+i*.072,-.62+i*.16));
     [0,.22,.33,.44,.55,.66].forEach((t,i)=>add('tang',i-3,t,.3,.44+i*.095));
     add('horn',50,.19,.57,.84);add('cymbal',0,.79,.5,.78);
     return {events,duration:.82}
   }
   if(kind==='win'){
     add('war',0,0,.4,.73);add('cymbal',-2,0,.5,.61);
     [50,57,62,66,69,74].forEach((n,i)=>add('zheng',n,.064*i,.98,.79,-.31+i*.11));
     [62,66,69,71,74].forEach((n,i)=>add('dizi',n,[.03,.27,.49,.66,.89][i],i===4?1.1:.23,.91));
     for(const n of [50,57,66])add('strings',n,.07,1.84,.87);
     add('bell',81,.9,1.32,.74,.36);add('yangqin',74,1.31,1,.47,-.36);
     return {events,duration:2.25}
   }
   add('gong',-5,0,1,.6);add('war',-4,0,.4,.8);
   for(const n of [38,45,53])add('strings',n,.02,2.08,.78);
   [65,62,57,50].forEach((n,i)=>add('qin',n,i*.38,1.6,.88,.22));
   add('erhu',65,.21,.63,.72,-.19);add('erhu',62,.88,1.44,.85,-.19);
   return {events,duration:2.46}
 }
 return {tracks,battle,measure,cue}
})();
