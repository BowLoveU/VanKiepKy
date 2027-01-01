'use strict';
// The route inspector reads the same quotes as travel. Its filters never write a destination.
const RouteStudy=(()=>{
 let owner,question=0,visited,loading,delay;
 const prompts=['Tất cả địa điểm','Nơi nào có thể chữa thương?','Nơi nào có chuyện mới?','Nơi nào chưa đến?','Lời đồn đã ghim ở đâu?'];
 function valid(r){
   const pin=r.storyPin;
   if(r.foundPath!==undefined&&r.foundPath!==true)return false;
   return pin===undefined||!!(r.campaign===3&&r.routeRumor&&pin&&sane(pin.site,16)&&typeof pin.words==='string'&&pin.words.length>0&&pin.words.length<800)
 }
 function forgotten(i){
   const q=NextLife.shelf().forgot;
   return q&&q.life<NextLife.life()&&q.name===Road.all()[i]&&!s.foundPath
 }
 const seen=i=>s.places20?.includes(i)&&!forgotten(i);
 function arrive(){
   const i=Road.here();
   if(!seen(i))visited={run:s,i};
   if(forgotten(i))s.foundPath=true
 }
 function prep(i){
   clearTimeout(delay);
   if(loading){loading.removeAttribute('src');loading=null}
   if(i==null||!sane(i,Road.all().length))return;
   const run=s;
   delay=setTimeout(()=>{
     if(s!==run||!Desk.is('map')||dlg.open)return;
     // Resolve the actual CSS asset, including flat web and embedded offline builds.
     const holder=document.createElement('div');
     holder.className='destination25 routeProbe';
     holder.innerHTML='<div class="routePic panorama25 '+Landscape.picture(i)+'"></div>';
     document.body.append(holder);
     const image=getComputedStyle(holder.firstElementChild).backgroundImage;
     holder.remove();
     const url=/url\("([^"]+)"\)/.exec(image)?.[1];
     if(!url||url.startsWith('data:'))return;
     loading=new Image();
     loading.decoding='async';loading.fetchPriority='low';
     loading.src=url;loading.decode().catch(()=>{})
   },120)
 }
 const pinned=i=>s.storyPin?.site===i;
 const verified=()=>s.routeRumor&&s.routeRumor.stage!=='open';
 function pinText(){
   const pin=s.storyPin;
   return pin?'<p class="routeWitness"><b>'+esc(Road.all()[pin.site])+' · '+(verified()?'Đã đối chứng':'Chưa xác minh')+'</b><br>“'+esc(pin.words)+'”</p>':''
 }
 function pin(){
   if(!s.routeRumor||!Free.active()||!Desk.is('work')||dlg.open||s.routeRumor.stage!=='open')return;
   const text=RouteRumor.words();
   if(!text)return;
   if(!s.storyPin)s.storyPin={words:text,site:Road.here()};
   else delete s.storyPin;
   save();render()
 }
 const questions=(events,q)=>Road.all().map((name,i)=>{
   const story=events.find(t=>!t.done&&t.i===i);
   const healing=story&&[0,1].includes(story.id);
   if(q===1&&!healing||q===2&&!story||q===3&&seen(i)||q===4&&!pinned(i))return null;
   const note=q===1?story.title+' · '+(story.e.hp?'Hồi '+story.e.hp+' máu':'Đang đầy máu')+' · Còn '+Atlas.left()+' năm':q===2?story.title:pinned(i)?verified()?'Đã đối chứng':'Chưa xác minh':i===Road.here()?'Đang ở đây':Road.length(i,Road.here())+' chặng';
   return {i,name,note}
 }).filter(Boolean);
 function choose(q,focus=false){
   if(!sane(q,prompts.length))return;
   question=q;owner=s;
   const rows=questions(Atlas.news(),q),sites=rows.map(item=>item.i);
   for(const e of app.querySelectorAll('.area21')){
     e.classList.toggle('routeMuted',!!q&&!sites.includes(+e.dataset.site));
     e.classList.toggle('routeAnswer',!!q&&sites.includes(+e.dataset.site))
   }
   modal='routeStudy';
   const menu=prompts.map((p,i)=>'<option value="'+i+'"'+(q===i?' selected':'')+'>'+p+'</option>').join('');
   const list=rows.map(r=>btn('trip:'+r.i,'<b>'+esc(r.name)+'</b><small>'+esc(r.note)+'</small>')).join('');
   dlg.innerHTML='<div class="spread modalHead"><h2>Hỏi đường</h2>'+ib('close','close','Đóng')+'</div>'+
    '<section class="routeQuestions"><select aria-label="Câu hỏi về địa đồ">'+menu+'</select>'+btn('close','Xem trên địa đồ · '+rows.length)+
    pinText()+'<div class="routeAnswers">'+(list||'<p>Chưa có địa điểm phù hợp. Hãy thử câu khác.</p>')+'</div></section>';
   if(!dlg.open)dlg.showModal();
   const field=dlg.querySelector('.routeQuestions select');
   field.onchange=()=>choose(+field.value,true);
   if(focus)field.focus()
 }
 function takeArrival(){
   const fresh=visited?.run===s&&visited.i===Road.here();
   visited=null;
   return fresh?Road.here():null
 }
 function marker(i,events){
   const active=owner===s&&question;
   const hit=active&&questions(events,active).some(r=>r.i===i);
   return [active?(hit?'routeAnswer':'routeMuted'):'',pinned(i)?(verified()?'pinProved':'pinRumor'):''].join(' ')
 }
 function heading(){
   const count=s.places20.filter(seen).length+'/'+Road.all().length;
   return btn('routeQuestion','Hỏi đường · '+count,'','askRoutes',false,'Hỏi đường · Đã đến '+count)
 }
 function places(to,k){
   const route=[];
   let from=Road.here();
   while(from!==to&&route.length<Road.all().length){
     from=k>=2?to:Free.active()?Free.next(to,from):from+Math.sign(to-from);
     route.push(seen(from)?Road.all()[from]:from===to?Road.all()[from]+' (chưa đến)':'Chặng chưa biết')
   }
   return route.join(' → ')
 }
 function comparison(to,a,b){
   const pair=[a,b].map(k=>({...Road.quote(to,k),k})),time=Math.max(1,...pair.map(q=>q.years));
   const rows=pair.map((q,index)=>{
     const other=pair[1-index];
     const menu=[0,1,2,3].filter(k=>Road.methodName(k)).map(k=>'<option value="'+k+'"'+(k===q.k?' selected':'')+(k===other.k?' disabled':'')+'>'+Road.methodName(k)+'</option>').join('');
     const labels=[q.years<other.years?'Nhanh hơn':'',q.cost<other.cost?'Ít linh thạch hơn':''].filter(Boolean);
     return '<section><select aria-label="Tuyến '+(index+1)+'">'+menu+'</select>'+
      '<b>'+q.years+' năm · '+q.cost+' linh thạch'+(q.energy?' · '+q.energy+' linh tức':'')+'</b>'+
      '<progress max="'+time+'" value="'+q.years+'" aria-label="Số năm"></progress><small>'+esc(places(to,q.k))+'</small><strong>'+labels.join(' · ')+'</strong>'+
      (q.lock?'<small>'+esc(q.lock)+'</small>':'')+'</section>'
   }).join('');
   return '<div class="compareRows" data-to="'+to+'">'+rows+'</div>'
 }
 function compare(to){
   return '<div data-reading-frame="paths-'+to+'" class="comparePaths"><details><summary>So hai tuyến đường</summary>'+comparison(to,1,2)+'</details></div>'
 }
 dlg.addEventListener('change',e=>{
   const row=e.target.closest('.compareRows');
   if(!row||modal!=='province')return;
   const fields=[...row.querySelectorAll('select')],index=fields.indexOf(e.target);
   if(index<0)return;
   row.outerHTML=comparison(+row.dataset.to,...fields.map(field=>+field.value));
   dlg.querySelectorAll('.compareRows select')[index].focus({preventScroll:true})
 });
 const opened=new WeakSet();
 app.addEventListener('toggle',event=>{
   if(event.target.matches('.pathWeather')&&!event.target.open)opened.add(s)
 },true);
 function effects(){
   const view=ValleySeasons.map(s.chapters||{});
   return view?'<details class="pathWeather"'+(opened.has(s)?'':' open')+'><summary>Tin sơn hà</summary>'+view+'</details>':''
 }
 const ask=()=>choose(owner===s?question:0);
 return {valid,arrive,seen,prep,takeArrival,marker,heading,ask,compare,effects,pin}
})();
