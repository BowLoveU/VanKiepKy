'use strict';
const el=id=>document.getElementById(id),dlg=el('dlg'),app=el('app'),key='vankiepky.life.v12';
// A separate top-layer dialog keeps the underlying save/skill panel intact on cancel.
const gamePrompt=el('gamePrompt');
function askGame(title,message,label='Đóng',accept=null,months){
 if(gamePrompt.open)return;
 el('promptTitle').textContent=title;
 el('promptBody').textContent=message;
 el('promptAge').innerHTML=months==null?'':QuietYears.preview(months);
 const [back,yes]=gamePrompt.querySelectorAll('button');
 back.hidden=!accept;
 yes.textContent=label;
 function finish(agreed){
   if(!gamePrompt.open)return;
   back.onclick=yes.onclick=gamePrompt.oncancel=gamePrompt.onpointerdown=gamePrompt.onclick=null;
   gamePrompt.close();
   if(agreed)accept?.()
 }
 back.onclick=()=>finish(false);
 gamePrompt.oncancel=e=>{e.preventDefault();finish(false)};
 yes.onclick=()=>finish(true);
 if(dlg.open&&modal==='skyAuction'){
   // A drag from the card to the dimmed floor must not dismiss the card.
   let pressedOutside=false;
   function outside(e){
     if(e.target!==gamePrompt)return false;
     const r=gamePrompt.getBoundingClientRect();
     return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom
   }
   gamePrompt.onpointerdown=e=>{pressedOutside=outside(e)};
   gamePrompt.onclick=e=>{
     if(!pressedOutside||!outside(e))return;
     e.preventDefault();e.stopPropagation();finish(false)
   }
 }
 gamePrompt.showModal()
}
window.addEventListener('keydown',e=>{
 if(gamePrompt.open||el('haloAward')?.open||el('termCard').open||el('releaseNotes').open)e.stopImmediatePropagation()
},true);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const glyph={
 bell25:'M4 17H20L18 14V10A6 6 0 0 0 6 10V14ZM10 20Q12 23 14 20M12 2V4',
 walk25:'M14 5a2 2 0 1 0 0-4 2 2 0 1 0 0 4M5 13L7 9 12 7 16 12 20 13M12 7L10 14 15 17 16 22M10 14L8 19 4 22',
 portal25:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 4L19 16H5ZM12 20L5 8H19Z',
 letter:'M2 5h20v14H2zM2 5l10 8L22 5M2 19l7-8m13 8-7-8',
 boat:'M2 16h20l-4 5H6zM12 15V2L4 13h8m3-8 5 8h-5Z',
 moon:'M21 15A10 10 0 0 1 9 3a10 10 0 1 0 12 12Z',

 pin:'M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM17 7l-3 7-7 3 3-7zM10 10l4 4',
 lock:'M5 10h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1ZM7 10V7a5 5 0 1 1 10 0v3m-5 4v3',hall:'M2 9h20L12 3 2 9ZM4 12h16M6 12v7m6-7v7m6-7v7M3 20h18M12 3V1',pair:'M10 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M1 20a6 6 0 0 1 12 0M11 16q7-7 12 4',store:'M3 9l2-6h14l2 6M3 9q2 6 6 0 3 6 6 0 3 6 6 0M5 13v8h14v-8M10 21v-6h4v6',theme:'M9 17V5l11-2v12M9 17a3 3 0 1 1-6 0 3 3 0 0 1 6 0M20 15a3 3 0 1 1-6 0 3 3 0 0 1 6 0M9 9l11-2',
 mountain:'M2 19L9 6l5 9 3-6 5 10H2M6 12l3 1 2-2M16 3a2 2 0 1 0 0 4a2 2 0 1 0 0-4',
 leaf:'M3 21 16 8M6 18C1 8 11 4 21 3c0 12-5 18-15 15Z',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M5 9l4 1M15 10l4-1',
 next:'M6 4l13 8-13 8z',sound:'M3 9h4l5-5v16l-5-5H3ZM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3ZM16 9l6 6m0-6-6 6',full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 home:'M2 11 12 3l10 8M5 10v11h14V10m-9 11v-7h4v7',
 settings:'M10 2h4l.7 2.5 1.5.9 2.5-.7 2 3.4-1.8 1.8v1.8l1.8 1.8-2 3.4-2.5-.7-1.5.9L14 20h-4l-.7-2.5-1.5-.9-2.5.7-2-3.4 1.8-1.8V10L3.3 8.2l2-3.4 2.5.7 1.5-.9ZM15 11a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
 save:'M4 3h13l4 4v14H3V3zM8 3v6h8V3M7 21v-8h10v8',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2m0 3v.25',
 map:'M2 5l7-2 6 3 7-2v15l-7 2-6-3-7 2zM9 3v15m6-12v15',
 bag:'M8 8l-3-5 7 1 7-1-3 5c8 6 7 13-4 13S0 14 8 8Zm0 0h8M12 12v5m-2-3h4',
 atk:'M4 20 18 6m-8 5 8-8 3 0 0 3-8 8M5 12l7 7',mind:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 good:'M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5z',coin:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9h6v6H9Z',
 pill:'M8 3h8m-6 0v5a7 7 0 1 0 4 0V3M6 14q3-2 6 0t6 0',
 shard:'M12 2 21 9 12 22 3 9ZM3 9h18M12 2 9 9l3 13 3-13Z',
 crown:'M12 2v2M6 16c2-1 1-11 6-11s4 10 6 11l2 2H4zM10 21h4',
 close:'M5 5l14 14M5 19 19 5',dice:'M4 3h16q1 0 1 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 1-2ZM7 7v1m5 4v1m5 4v1',
 back:'M20 12H4m7-7-7 7 7 7',person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 8 0 0 1 16 0Z'};
const icon=n=>n?`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${glyph[n]}"/></svg>`:'';
const btn=(id,t='',n='',cls='',off=false,tip='')=>`<button data-do="${id}" class="${cls}" ${off?'disabled':''} ${tip?'title="'+esc(tip)+'" aria-label="'+esc(tip)+'"':''}>${icon(n)}${t}</button>`;
const ib=(a,n,l)=>btn(a,'',n,'icon',false,l);
const seal=`<span class="seal">${icon('mountain')}</span>`;
const card=(id,title,sub,on=false,off=false)=>btn(id,`<b>${title}</b><small>${sub}</small>`,'','card '+(on?'picked':''),off);
let mode='home',step=0,tab=0,draft,modal='',timer,sound=true,ctx,storage=true;
try{sound=localStorage.getItem('vankiepky.effects')!=='off'}catch{}
const names=['Lâm Hoài An','Tạ Vân Chi','Lục Trường Ca','Diệp Thanh Hà','Tô Mộ Vũ','Tần Nhất Diệp','Thẩm Dạ Lan','Vân Tịch','Hứa Minh Nguyệt','Bạch Vô Trần'];
const rand=n=>Math.floor(Math.random()*n),pick=a=>a[rand(a.length)],sane=(n,max)=>Number.isInteger(n)&&n>=0&&n<max;
function valid(m){
 if(!m||!NextLife.valid(m)||!GatePaths.valid(m.run)||!Journeys.valid(m,valid)||m.guideSeen!==undefined&&typeof m.guideSeen!=='boolean')return false;
 if(m?.beta26)return false;
 const r=m?.run;
 if(m?.keys!==undefined&&(!Array.isArray(m.keys)||m.keys.length>180||!m.keys.every(v=>typeof v==='string'&&/^(origin|tal|path)\d{1,2}$/.test(v))))return false;
 if(m?.v!==1||(m.unlocked!==undefined&&(!Array.isArray(m.unlocked)||!m.unlocked.every(i=>sane(i,ends.length))))||!Array.isArray(m.book)||m.book.length>200||!sane(m.lives,1e7)||!sane(m.points,1e8)||!Array.isArray(m.gift)||m.gift.length!==3||!m.gift.every(i=>sane(i,6))||!m.book.every(x=>x&&ImmortalRoad.validMemory(x)&&sane(x.n,ends.length)&&sane(x.age,2000)&&typeof x.name==='string'))return false;
 if(!Lanterns.valid(m)||!RiverJobs.valid(m)||!Chronicle.valid(m)||!VanityShop.valid(m))return false;
 if(r===null)return true;
 if(r&&!LawInsight.valid(r))return false;
 if(r&&!Calendar22.valid(r))return false;
 if(r?.gender!==undefined&&!['Nam','Nữ'].includes(r.gender))return false;
 if(!r||(r.birthSet!==undefined&&r.birthSet!==1)||(r.stormMiss!==undefined&&!sane(r.stormMiss,21))||(r.battle?.poison!==undefined&&!sane(r.battle.poison,4))||(r.carry!==undefined&&!sane(r.carry+1,9))||typeof r.name!=='string'||r.name.length>40||!sane(r.origin,origins.length)||!sane(r.path,paths.length)||!sane(r.root,5)||!sane(r.land,4)||!sane(r.sect,4)||!sane(r.level,7)||!sane(r.age,2000)||r.age<16||!Array.isArray(r.talents)||r.talents.length!==3||!r.talents.every(i=>sane(i,talents.length))||!Array.isArray(r.seen)||!Array.isArray(r.log)||r.log.length>180||!r.log.every(x=>sane(x.age,2000)&&Calendar22.valid(x)&&typeof x.title==='string'&&typeof x.body==='string'))return false;
 if(![...Object.keys(labels).filter(k=>!['bond','ore','herb'].includes(k)),'weapon','robe','won'].every(k=>Number.isSafeInteger(r[k]))||(r.event!==null&&!sane(r.event,24))||(r.ending!==null&&(!sane(r.ending,ends.length)||!sane(r.reward,1000))))return false;
 if(BirthCatalog.current(r)){
   const allowed=BirthCatalog.list('tal',r);
   if(!BirthCatalog.heritage(r.origin)||new Set(r.talents).size!==3||!r.talents.every(id=>allowed.includes(id)))return false;
 }
 if(r.excursion!=null&&(!['wander','oath','event','tales','node','plot','deep','last'].includes(r.excursion.tab)||!sane(r.excursion.age,2000)||!sane(r.excursion.site,r.campaign===3?16:4)))return false;
 if(r.pendingStory!=null&&(typeof r.pendingStory.t!=='string'||typeof r.pendingStory.body!=='string'))return false;
 if(!Domains.valid(r)||!Mining.valid(r)||!Festivals.valid(r))return false;
 if(!Frontier.valid(r)||!VillageVisits.valid(r)||!SecretArts.valid(r)||m.secretMotion!==undefined&&!sane(m.secretMotion,4)||!Tribulation.valid(r)||!RareArts.valid(r)||!Artisan.valid(r)||!Seasons.valid(r)||!Vow.valid(r,m.book)||!FirstSteps.valid(r)||!SonMon.valid(r)||!Haven.valid(r)||!SkyRace.valid(r)||!SkyBonds.valid(r)||!Fate.valid(r)||!Cloister.valid(r)||!VanBao.valid(r)||!Ferry.valid(r)||!Stage27.valid(r)||!Spirit26.valid(r)||!Ritual.validRoll(r.outcome16?.roll212)||!Atlas.valid(r)||!Orders.valid(r)||!Stock.valid(r)||!validSea(r)||!Bazaar.valid(r)||!Life.valid(r)||!Auto.valid(r)||!Dao.valid(r)||!Gear.valid(r)||!Wander.valid(r))return false;const b=r.battle;return b===null||!!b&&['qi','turn'].every(k=>sane(b[k],1e5))&&typeof b.note==='string'&&typeof b.name==='string';
}

// A purchase can update inventory, ledger and the current panel in nested calls.
let trading=false;
function tradeOnce(work,failure='Chưa thể lưu giao dịch. Đã hoàn lại tiền và hàng.'){
 if(trading)return;
 const before=structuredClone(meta),run=s;
 const previousNotice=el('notice').textContent;
 trading=true;
 let cancelled=false;
 try{
   const receipt=work();
   trading=false;
   cancelled=receipt===false;
   if(!cancelled&&save())return receipt
 }catch(error){
   console.warn('Giao dịch bị hủy',error.name)
 }finally{trading=false}
 // A rejected quote has not changed anything. Keep pending offers and their identities.
 if(!cancelled){
   // Open panels and the desk use the current run as their ownership token.
   for(const key of Object.keys(run))if(!Object.hasOwn(before.run,key))delete run[key];
   s=Object.assign(run,before.run);
   meta=before;meta.run=s;
   notify(ProfileLock.warning()||failure)
 }
 if(dlg.open&&(!cancelled||el('notice').textContent!==previousNotice)){
   const message=dlg.querySelector('.saveWarning')||document.createElement('p');
   message.className='saveWarning';message.setAttribute('role','alert');
   message.textContent=el('notice').textContent;
   if(!message.isConnected&&message.textContent)dlg.prepend(message);
   message.scrollIntoView({block:'nearest'})
 }
 return null
}
function save(){if(trading)return true;if(s){FirstSteps.track();Chronicle.claim();capXP();Orders.init();Road.mark()}Desk.remember();return persistProfile(meta)}
function persistProfile(profile){
 
 try{
   const raw=JSON.stringify(profile);
   if(!ProfileLock.writable())return false;
   localStorage.setItem(Accounts.scope(),raw);
   ProfileLock.remember(raw);storage=true;return true
 }catch{storage=false;notify('Không thể tự lưu. Hãy xuất bản lưu JSON.');return false}
}
function notify(t,duration=2600){el('notice').textContent=t;el('notice').className='on';clearTimeout(timer);timer=setTimeout(()=>el('notice').className='',duration)}
function chime(start=0){Soundscape.chime(start)}
const textSizes={small:'Nhỏ',medium:'Vừa',large:'To'};
const textSizeKey='vankiepky.textSize';
const frameWidths={auto:'Tự động',1280:'1.280 px',1600:'1.600 px',1920:'1.920 px'};
const frameWidthKey='vankiepky.frameWidth';
function applyTextSize(size){
 document.documentElement.dataset.textSize=Object.hasOwn(textSizes,size)?size:'small';
}
try{applyTextSize(localStorage.getItem(textSizeKey))}catch{applyTextSize('small')}
function applyFrameWidth(width){
 document.documentElement.dataset.frameWidth=Object.hasOwn(frameWidths,width)?width:'auto';
}
try{applyFrameWidth(localStorage.getItem(frameWidthKey))}catch{applyFrameWidth('auto')}
function releaseVersion(){
 return document.title.split('•')[0].trim().split(' ').pop()
}
function releaseButton(){
 return `<button type="button" class="releaseButton" aria-haspopup="dialog" aria-controls="releaseNotes">${icon('book')} Nhật ký cập nhật <span>${esc(releaseVersion())}</span></button>`
}
window.addEventListener('click',e=>{
 if(!e.target.closest('.releaseButton'))return;
 const notes=el('releaseNotes');
 el('releaseTag').textContent=releaseVersion();
 notes.showModal();
 notes.querySelector('.releaseScroll').scrollTop=0
},true);
function tools(){
 return ib('settings','settings','Cài đặt')+ib('full','full','Toàn màn hình')
}
function header(crumb,play){return `<div class="top spread"><div class="row">${seal}<h3>Vạn Kiếp Ký</h3><span class="crumb">${crumb}</span></div><div class="tools">${play?btn('map','Địa đồ','map','',!!s.battle||s.event!==null||!alive())+btn('shop','Phường thị','bag','',!!s.battle||!alive())+ib('files','save','Lưu và tải'):''}${play&&s?.carry>=0?ib('echo','leaf','Tín vật tiền kiếp'):''}${ib('help','help','Cách chơi')}${tools()}</div></div>`}
function home(){
 return `<div class="homepage"><div class="homeTools tools">${btn("logout",'<span>'+Accounts.label()+'</span><span> · Đổi hồ sơ</span>',"person","logout")}${tools()}</div><div class="intro">
 <div class="row">${seal}<span class="eyebrow">Vạn lối nhân sinh</span><span class="line"></span></div>
 <h1>Vạn Kiếp Ký</h1><p>Ba thiên truyện và một kiếp tự do.</p>
 <div class="menu">${Journeys.canPlay()?btn('continue','Tiếp tục','next','primary'):s?LifeReview.button():''}${ResumeTask.html()}${Rewarded.button()}${btn('new','Chơi mới','leaf',alive()?'':'primary')}${btn('archive','Luân hồi các','book')}${btn('vanityShop','Cửa hàng trả phí','store')}${btn('help','Cách chơi','help')}</div>
 <div class="homeLinks">${releaseButton()}${Support.button()}</div>
 </div><div class="homeFoot">${btn('files','Bản lưu','save','plain')}<span>·</span>${storage?'Đã bật tự động lưu':'Không thể tự lưu · Hãy xuất bản lưu'}</div></div>`
}
function randomDraft(){
 const talents=[];while(talents.length<3){const n=rand(48);if(!talents.includes(n))talents.push(n)}
 draft={name:pick(names),origin:rand(32),talents,root:rand(5),path:rand(6)};tab=0;
}
function setup(){
 if(step===-1)return newChapters();if(step===3)return professionPick();const d=draft,o=origins[d.origin],sel=d.talents,head=['Chọn xuất thân','Chọn ba thiên phú','Chọn đường tu'][step];
 let body='';
 if(!step)body=`<div class="row wrap"><label for="hero"><b>Đạo danh</b></label><input class="input" maxlength="20" id="hero" aria-label="Đạo danh" value="${esc(d.name)}">${ib('rename','dice','Gieo tên khác')}${meta.lives?btn('echo',d.carry>=0?memoriesOfLife[d.carry][0]:'Chọn tín vật','leaf',''):''}<span class="line"></span><div class="picks">${['Nhân gian','Kỳ nhân','Dị thế','Hải ngoại'].map((a,i)=>btn('tab:'+i,a,'',tab===i?'picked':'')).join('')}</div></div>
 <div class="cards">${origins.map(([name,,,,,attr],i)=>Math.floor(i/8)===tab?card('origin:'+i,name,labels[attr]+(attr==='hp'?' tối đa':'')+' +'+(attr==='coin'?income(baseGift[attr]):baseGift[attr]),d.origin===i):'').join('')}</div>
 <div class="preview"><b>${o[0]} · ${o[1]}</b><p>${o[2]}</p><small>Biến cố riêng năm 25 tuổi</small></div>`;
 if(step===1)body=`<div class="picks">${talents.map((a,i)=>i%6?'':btn('tab:'+i/6,a[1],'',tab===i/6?'picked':'')).join('')}</div>
 <div class="cards">${talents.map(([n,,v],i)=>Math.floor(i/6)===tab?card('tal:'+i,n,talentText(i,v,d),sel.includes(i)):'').join('')}</div>
 <div class="preview row wrap"><b>Đã chọn ${sel.length}/3</b>${sel.map(i=>btn('tal:'+i,talents[i][0]+' ×')).join('')}${sel.length?'':'Chọn thiên phú từ bất kỳ nhóm nào.'}</div>`;
 if(step===2)body=`<div class="picks">${roots.map(([n,v],i)=>btn('root:'+i,n+' · '+v,'',d.root===i?'picked':'')).join('')}</div><div class="cards">${paths.map(([n,v],i)=>card('path:'+i,n,v,i===d.path)).join('')}</div>
 <div class="preview"><h3>${esc(d.name)} · ${o[0]}</h3>${paths[d.path][0]} · ${roots[d.root][0]} linh căn<br>${sel.map(i=>talents[i][0]).join('　·　')}<p><small>Bắt đầu tu luyện năm ${d.campaign===2?18:16} tuổi. ${d.campaign===2?'Mỗi năm là một lựa chọn của riêng ngươi.':d.campaign?'Đại triều tới năm 52 tuổi.':'Cổng trời mở năm 39 tuổi.'}</small></p></div>`;
 return `<div class="shell">${header('Kiếp thứ '+(meta.lives+1))}<section class="sheet setup"><div class="spread"><div><div class="eyebrow">Bước 0${step+1} / 0${d.campaign?4:3}</div><h2>${head}</h2></div>${btn('random','Gieo ngẫu nhiên','dice')}</div>${body}
 <div class="spread bottom">${btn('back','Quay lại','back')}<small>${['32 xuất thân · 4 nhóm','48 thiên phú · Bấm lại để bỏ chọn','6 đường tu · 5 linh căn'][step]}</small>${btn('forward',step===2&&!d.campaign?'Nhập thế':'Tiếp theo','next','primary',step===1&&sel.length!==3)}</div></section></div>`;
}
function meter(title,v,max,style=''){
 const key=({'Sinh lực':'hp','Tu vi':'xp','Kinh nghiệm':'exp'})[title];
 if(key)title=Glossary.mark(key,title);
 return `<div class="meter"><div class="spread"><b>${title}</b><span>${v} / ${max}</span></div><div class="bar ${style}"><div style="width:${Math.max(0,Math.min(100,100*v/max))}%"></div></div></div>`}
const sects=['Chưa nhập môn','Thính Vân','Hội Đèn Sông','Tán tu'];
function side(){
 if(seaMode())return oceanSide();const n=Stage27.need(),bc=breakCost();
 return `<aside class="sheet side"><div class="spread"><h2>${esc(s.name)}</h2><span class="badge">${Stage27.title()}</span></div><small>${paths[s.path][0]} · ${roots[s.root][0]} linh căn · ${sects[s.sect]}</small>
 ${meter('Sinh lực',s.hp,s.max,'hp')}${n?meter('Tu vi',s.xp,n):'<p>Tu vi viên mãn</p>'}
 <div class="stats">${['atk','mind','good','coin','pill','shard'].map(k=>`<div class="stat spread"><span>${icon(k)} ${labels[k]}</span><b>${s[k]}</b></div>`).join('')}</div>
 <div class="col">${n?btn('level',s.xp>=n?'Đột phá · −'+bc+' máu':'Cần '+(n-s.xp)+' tu vi nữa','mountain','primary wide',!alive()||!!s.battle||s.hp<=bc||s.xp<n):''}
 ${btn('heal','Dùng đan · +'+healing()+' máu','pill','wide',!!s.battle||!alive()||!s.pill||s.hp>=s.max)}
 ${btn('profile','Hồ sơ & nhân duyên','person','wide')}</div>
 <div class="slot">${s.talents.map(i=>'<small>'+talents[i][0]+'</small>').join('')}${s.pet?'<small>Bạch Lộc</small>':''}</div><small>Miên · ${s.mien} &nbsp; / &nbsp; Kha · ${s.kha}</small></aside>`;
}
function choice(id,i,t,sub='',lock=''){return btn(id+':'+i,`<span class="key">${i+1}</span><span><b>${t}</b>${sub||lock?'<small>'+ (lock||sub)+'</small>':''}</span>`,'','choice',!!lock)}
function arena(){
 const b=s.battle;
 return `<div class="fight">${meter(esc(b.name),b.hp,b.max,'hp')}<p class="spread"><b class="red">Đòn kế tiếp của địch · ${intent()} sát thương</b><b>Khí ${b.qi}/5</b></p><small>${esc(b.note)}</small></div>
 <div class="choices two">${choice('hit',0,'Tấn công','Tích 1 khí')+choice('hit',1,'Thủ thế','Đỡ 80% · Tích 2 khí')+choice('hit',2,paths[s.path][2],'Tiêu hao '+ult()+' khí',b.qi<ult()?'Cần '+ult()+' khí':'')+choice('hit',3,'Dùng đan','Hồi '+healing()+' máu',pillLock(b))+skillChoice()}</div>`
}
function scene(){
 const p=alive()?current():null,b=s.battle,l=!alive()?3:b?.boss?3:p?.land??s.land;
 let title=!alive()?ends[s.ending][0]:b?'Giao đấu · Lượt '+(b.turn+1):p?p.title:lands[s.land][0];
 let content='';
 if(!alive())content=`<div class="ending"><div class="eyebrow">Kết cục ${String(s.ending+1).padStart(2,'0')} / 26 · +${s.reward} mảnh ký ức</div><p class="story">${ends[s.ending][1]}</p><p>${s.age} tuổi · ${Stage27.title()} · Thắng ${s.won} trận</p><div class="row wrap">${btn('archive','Luân hồi các','book')+btn('new','Bắt đầu kiếp mới','leaf','primary')}</div></div>`;
 else if(b)content=arena();
 else if(p)content=`<p class="story">${p.body}</p><div class="row eyebrow">${s.event!==null?'Kỳ ngộ':'Lựa chọn của ngươi'}<span class="line"></span></div><div class="choices">${p.options.map((c,i)=>choice('choose',i,c.t,'',c.lock)).join('')}</div>`;
 else content=`<p class="story">Năm nay ngươi muốn làm gì? <br><small>${lands[s.land][1]} tại đây. Mỗi việc có thể mất vài tháng hoặc nhiều năm.</small></p>
 <div class="choices two">${[['Bế quan','+'+retreatGain()+' tu vi'],['Du ngoạn','Kỳ ngộ hoặc giao đấu'],['Làm việc','+'+income(wage())+' linh thạch · +1 công'],['Dưỡng thương',care().label],['Tìm Miên','Kết giao · +1 công đức'],['Gặp Kha','Kết giao · +1 công đức']].map(([t,v],i)=>choice('act',i,t,v)).join('')}</div>`;
 return `<section class="sheet scene"><div class="painting l${l}"><div class="stamp">${s.age} tuổi</div><div class="place"><small>${!alive()?'HỒI KẾT':p||b?lands[l][0].toUpperCase():'TU HÀNH'}　·　${missions[Math.min(3,Math.floor((s.age-16)/6))].toUpperCase()}</small><h2>${title}</h2></div></div><div class="text">${content}</div></section>`;
}
const logs=()=>'<div class="log">'+s.log.map((x,i)=>{
 const {cards,rest}=Ritual.unpack(x.body);
 return `<article><b><span class="journalAge">${x.age} tuổi${x.month22===undefined?'':' · Tháng '+(x.month22+1)}</span> · ${esc(x.title)}</b>${cards}<p ${i===0?'data-reading-log':''}>${Reading.html(rest)}</p></article>`
}).join('')+'</div>';
function play(){if(wMode())return wScreen();if(seaMode())return oceanPlay();
 return `<div class="shell">${header('Kiếp thứ '+(meta.lives+Number(alive()))+'　·　Căn cứ '+lands[s.land][0],true)}<div class="grid">${side()}${scene()}<aside class="sheet diary"><div class="spread"><h3>Nhật ký tu hành</h3>${ib('log','book','Đọc toàn bộ nhật ký')}</div>${logs()}<div class="goal"><b>${!alive()?'Kiếp này đã khép':s.battle?'Thiên cơ':'Lời nhắc'}</b>${!alive()?'Vào Luân hồi các để dùng ký ức.':s.battle?'Thủ thế trước đòn mạnh, dùng tuyệt kỹ khi đủ khí.':s.hp<=breakCost()&&s.xp>=Stage27.need()?'Hồi máu trước khi đột phá.':s.xp>=Stage27.need()?'Đã đủ tu vi. Hãy đột phá khi còn đủ máu.':'Cổng mở năm 39 tuổi. Tìm mảnh chuông, kết giao và tăng cảnh giới.'}</div></aside></div></div>`
}
function render(){
 if(mode==='dawn'){document.body.className='dawn';Dawn.paint();return}
 if(s)Life.init();
 if(mode==='play'&&s)Tribulation.resume();
 if(mode==='play'&&!alive()&&LifeReview.paint()){
  Auto.tick();FirstSteps.refresh();return
 }
 const thread=app.querySelector('.d-heart .paper');
 const threadScroll=thread&&[thread.scrollTop,thread.parentElement.scrollTop];
 const old=app.querySelector('.duelNotes'),top=old?.scrollTop||0;
 const follow=!old||Number(old.dataset.viewWidth)!==innerWidth||old.scrollHeight-old.clientHeight-top<18;
 document.body.className=mode;app.innerHTML=mode==='home'?home():mode==='setup'?Birth.setup():Desk.html();
 const dock=app.querySelector('.dock'),currentTab=dock?.querySelector('[aria-current]');
 if(currentTab&&dock.scrollWidth>dock.clientWidth){
  const a=currentTab.getBoundingClientRect(),b=dock.getBoundingClientRect();
  dock.scrollLeft+=a.left-b.left+(a.width-b.width)/2
 }
 if(mode==='play'){
  if(s.thunder27)Thunder.resume();
  else if(s.outcome16||s.victory18){if(!Ritual.resumeRoll())Receipt.reveal()}
  else Reading.story(app);
  Reading.journal(app)
 }
 const list=app.querySelector('.duelNotes');
 if(thread){
   const page=app.querySelector('.d-heart .paper');
   if(page&&thread.querySelector('.fateStory33')?.textContent===page.querySelector('.fateStory33')?.textContent&&
      thread.querySelector('.fateHero h2')?.textContent===page.querySelector('.fateHero h2')?.textContent){
     page.scrollTop=threadScroll[0];
     page.parentElement.scrollTop=threadScroll[1]
   }
 }
 if(list){list.dataset.viewWidth=innerWidth;list.scrollTop=follow?list.scrollHeight:top}
 Auto.tick();;Opportunities.refresh();FirstSteps.refresh();
 // A single turn may also start a dice roll or open a journey panel.
 if(s?.pack?.pendingHalos?.length)queueMicrotask(Gear.showHalo)
}

function pop(type){if(mode==='play'&&['shop','map'].includes(type)){Desk.go(type);return}if(wShow(type))return;if(oceanDialog(type))return;
 modal=type;let title='',body='';
 if(type==='settings'){
  title='Cài đặt';
  body=`<div class="settingsPanel">
  <div class="textOptions" role="group" aria-labelledby="settingsTextLabel"><b id="settingsTextLabel">Cỡ chữ</b>${Object.entries(textSizes).map(([size,label])=>
   `<button data-do="setTextSize:${size}" aria-pressed="${document.documentElement.dataset.textSize===size}">${label}</button>`
  ).join('')}</div>
  ${Reading.settings()}
  ${FxQuality.settings()}
  <label for="settingsTheme"><b>Nhạc nền</b></label><select id="settingsTheme">${Soundscape.options()}</select>
  <div class="volumeSetting"><label for="settingsVolume"><b>Âm lượng chung</b></label><output for="settingsVolume">${Soundscape.volume()}%</output><input id="settingsVolume" type="range" min="0" max="100" value="${Soundscape.volume()}"></div>
  <button data-do="sound" aria-pressed="${sound}">Hiệu ứng âm thanh <span aria-hidden="true">· ${sound?'Bật':'Tắt'}</span></button>
  <label for="settingsWidth"><b>Độ phân giải</b></label><select id="settingsWidth" aria-describedby="settingsWidthHelp">${['auto','1280','1600','1920'].map(width=>
   `<option value="${width}" ${document.documentElement.dataset.frameWidth===width?'selected':''}>${frameWidths[width]}</option>`
  ).join('')}</select><small id="settingsWidthHelp">Giới hạn chiều rộng khung game web. Khung tự thu theo kích thước cửa sổ.</small>
  ${FirstSteps.settings()}
  ${releaseButton()}
  ${mode==='home'?'':btn('home','Về màn hình tiêu đề','home','',Receipt.blocked('home'))}
  </div>`;
 }
 if(type==='files'){
 title='Bản lưu · '+Accounts.label();body=`<p>${storage?'Game tự lưu sau mỗi quyết định trên máy này.':'Không thể tự lưu. Hãy tải bản sao trước khi đóng game.'} Bản lưu bao gồm cả ký ức các kiếp trước. Nếu đổi máy hoặc đổi trình duyệt, hãy xuất bản lưu rồi nhập lại ở nơi mới.</p><br>
 ${ProfileVault.panel()}${bookmarks()}<div class="preview">${s?esc(s.name)+' · '+s.age+' tuổi · '+Stage27.title()+' · '+(alive()?'Đang tu hành':'Đã kết kiếp'):'Chưa có nhân vật'}<br>${meta.lives} kiếp đã qua · ${meta.points} mảnh ký ức</div><br><div class="row wrap">${btn('export','Xuất bản lưu','save','primary')+btn('import','Nhập bản lưu','book')}</div>`
 }
 if(type==='help'){
 title='Cách chơi · Vạn lối nhân sinh';
 title='Cách chơi · Vạn Kiếp Ký';
 body=`<div class="guide helpBook"><h3>Bắt đầu từ đâu?</h3>
 <p>Muốn tăng tu vi, mở <b>Du ngoạn → Tu hành</b>. Cần linh thạch, vào <b>Mưu sinh</b>. Muốn tự làm đồ, chọn <b>Phường thị → Chế tác</b>.</p>
 <p>Chấm đỏ báo có việc đang chờ. Chạm dấu hỏi cạnh một chỉ số để xem nó giúp gì cho nhân vật.</p>
 <details><summary>Kiếp đầu và danh hiệu</summary>
 <p>Chọn <b>Cốt truyện</b> để theo một trong ba câu chuyện. Chọn <b>Tu tiên tự do</b> để tự tìm đường qua 16 miền. Khi tạo nhân vật, hãy chọn chủng tộc, xuất thân, ba thiên phú và đường tu.</p>
 <p>Bấm vào một chỉ số để tìm các lựa chọn tăng điểm đó. Chọn <b>Đang khóa</b> hoặc <b>Đã mở</b> để lọc. Bấm lại để xem cả hai. Xóa bộ lọc vẫn giữ những gì đã chọn.</p>
 <p>Chọn thẻ có ổ khóa để xem giá trong Luân hồi các. Bạn chỉ mất mảnh ký ức khi đồng ý mở. Mỗi lần bắt đầu kiếp mới, hãy xem những gì mình đã mở trước khi chọn.</p>
 <p>Mở <b>Nhân vật → Danh hiệu</b> để chọn danh hiệu đã nhận. Vào <b>Luân hồi các → Sảnh danh vọng</b> để xem toàn bộ thành tựu, kỷ vật và các kết cục.</p>
 <p><b>Người xuyên không</b> · Mở xuất thân ở nhóm Đặc biệt bằng mảnh ký ức. ${Dao.haloGoal}</p>
 <p>Khi tạo nhân vật, mở nhóm Đặc biệt và chọn Thiên Tử Chi Muội hoặc Thiên Tử Chi Đệ. Vào Du ngoạn → Thư nhà để đọc thư của anh và hồi âm. Quà được gửi thẳng vào túi. Đọc lại thư không nhận thêm quà.</p>
 </details>
 <details><summary>Địa đồ, du ngoạn và Bí cảnh</summary>
 <p>Chọn một nơi trên <b>Địa đồ</b> để xem đường đi, số năm và chi phí trước khi lên đường. Trên điện thoại, bạn có thể chuyển sang <b>Danh sách</b> để tra từng nơi.</p>
 <p>Trên đường đi hoặc khi <b>Du ngoạn giang hồ</b>, đôi khi bạn sẽ thấy một dấu lạ. Mở tab <b>Bí cảnh</b> hoặc chọn Bí cảnh trên Địa đồ để đọc lại. Chọn Lần theo để dành manh mối tiếp theo cho một cửa. Vào Hành trang trước khi trả lời để xem các lựa chọn. Sau khi khép cửa, Luyện lại không tốn năm và không nhận thêm quà. Có dấu chỉ hiện rõ sau vài lần gặp. Khi lối vào đã mở, hãy tới nơi ghi trong sổ.</p>
 <p>Trong Bí cảnh, chọn ô sáng nối với chỗ bạn đứng. Đáp sai một câu chuyện sẽ tắt một đèn. Tắt cả hai thì buộc phải rời đi với phần quà nhỏ. Rời hẳn để nhận thưởng mất một năm.</p>
 <p>Từ Vườn Trà Mưa, bạn sẽ gặp ải thắp đèn, ghép cầu đá và giao đấu. Xem máu, công và thưởng trước khi chọn lối. Tinh anh mạnh hơn quái thường, cũng giữ nhiều thạch hơn. Thắng trận giữa đường thì mở lại Bí cảnh để đi tiếp. Được rút sớm, nhưng nếu thua trận sẽ khép cửa và mất phần thưởng tích lũy.</p>
 <p><b>Lịch tháng</b> · Mỗi ô dưới tuổi là một tháng. Ba ô liền màu tạo thành một mùa. Qua tháng 12, ngươi thêm một tuổi và Phúc địa vận hành theo tốc độ trong giới. Dưỡng thương mất 1 tháng, thu hái 2 tháng, hộ tống 4 tháng. Bế quan vẫn tính bằng năm.</p>
 <p><b>Du ngoạn</b> · Mở một nhánh rồi xem Túi đồ hoặc Nhân vật. Bấm Du ngoạn để trở lại đúng chỗ. Dùng nút Về Du ngoạn để rời nhánh. Qua năm vẫn có thể lỡ hẹn.</p>
 <p>Vào Du ngoạn → Du ngoạn giang hồ. Mỗi chuyến có thể gặp người lạ, nhận thư hoặc bị phục kích. Có trận buộc phải đánh. Nếu nhận lời Lạc Ninh, xem thời hạn trong Hẹn ước. Nơi lập ấn hào quang cực hiếm, không có mốc đảm bảo. Thu hái ở Mưu sinh khi chơi Tu tiên tự do. Tên màu xanh là chỉ số dùng để thử vận. Lựa chọn trung tính không cần gieo. Tổng bằng hoặc cao hơn mức yêu cầu là thành công. Mỗi vùng có một vòng hào quang. Khác tộc vẫn nhận mọi chỉ số, cùng tộc mở thêm kỹ năng mỗi ba lượt.</p>
 <p>Mở Du ngoạn → Địa đồ. Chấm son đánh dấu nơi đang đứng, phong thư chỉ nơi giao nhiệm vụ. Rê chuột để xem đường, bấm vào địa danh để chọn cách đi. Mở Thế lực để xem các phái đóng ở mỗi miền. Mở Chuyện để xem loại sự kiện, phần thưởng và lịch sáu năm tới. Tại Du ngoạn, khung dưới các lối đi cho biết sự kiện đang diễn ra và kỳ tiếp theo ở nơi ngươi đứng. Bấm Tham gia để xem lựa chọn trước khi dành một năm cho sự kiện. Thưởng tăng theo cảnh giới. Tu vi vượt mức có thể nhận từ sự kiện được quy đổi thành linh thạch. Mở Nhật ký để xem những việc vừa xảy ra.</p>
 <p>Một số lựa chọn khi du ngoạn làm đổi nhu cầu vận chuyển, thuốc hoặc quặng. Mở Mưu sinh → Sàn cổ phiếu để xem tin. Tác động giảm một nửa vào năm thứ hai rồi hết. Bảng giá lưu tối đa 50 năm.</p>
 </details>
 <details><summary>Chế tác, ấp trứng và vẽ phù</summary>
 <p>Vào <b>Phường thị → Chế tác</b> để chọn nghề. Xem phí trước khi lấy thành phẩm. Tự tay chế tác không làm nhân vật già đi.</p>
 <p><b>Luyện đan.</b> Quạt để tăng hai mức lửa, hạ để giảm một mức. Khi lửa vừa đủ, cho một vị vào lò. Sau vị cuối, một số công thức cần qua thêm một đến ba mức lửa theo thứ tự. Lượt chỉnh lửa ở bước này tính riêng.</p>
 <p><b>Rèn vũ khí.</b> Chọn vũ khí đã có bản vẽ rồi chọn <b>Tự tay rèn</b>. Mỗi nhát búa cũng làm phần bên cạnh đổi theo. So độ dày với mẫu bạn muốn trước khi tôi phôi.</p>
 <p><b>Ấp linh thú.</b> Mua trứng ở Phường thị hoặc tìm khi du ngoạn. Vào <b>Nuôi thú</b> để ấp tự nhiên hoặc <b>Tự tay ấp</b> tăng thân thiết. Cả hai cách đều cần 10–50 năm tuổi tùy phẩm bậc và sức mạnh của thú. Hãy chừa chỗ trong túi cho linh thú.</p>
 <p><b>Vẽ phù.</b> Nối các điểm sáng cạnh nhau, kể cả theo đường chéo. Qua đủ điểm bắt buộc trước khi về đích. Với phù từ bậc 2, đi theo thứ tự ghi dưới khẩu quyết. Khi giao đấu, chọn <b>Dùng phù</b> để tạm dừng và chọn một lá. Bạn chỉ được dùng một lá mỗi trận, không mất lượt.</p>
 <p><b>Bản vẽ</b> · Mua ở Phường thị, đổi bằng cống hiến hoặc công trạng tại tông môn phù hợp, hoặc tìm khi du ngoạn. Xưởng chỉ hiện công thức đã học. Khi chế tác, nhớ mẫu rồi dập dấu theo thứ tự từng hàng từ trái sang phải. Phẩm càng cao càng nhiều dấu. Trong Tu tiên tự do, vào Du ngoạn → Đào khoáng để tìm vật liệu. Kỳ trân còn có ở sàn đấu giá và sự kiện Sao băng. Đúng dấu vẫn có thể hỏng. Đọc lượng hao trước khi chốt. Trong chợ, chọn món để xem chi tiết và chọn Mua sỉ nếu quầy còn nhiều món cùng loại.</p>
 </details>
 <details><summary>Tu hành, đột phá và tuổi thọ</summary>
 <p>Bế quan giúp bạn tăng tu vi. Khi thanh tu vi đầy, mở <b>Tu hành</b> để xem điều kiện đột phá và nguy cơ bị thương. Nếu cần, hãy chữa thương trước.</p>
 <p><b>Tu hành</b> · Bế quan nhận 20–25 tu vi cơ bản mỗi năm, đã tính cả phần nhận khi sang năm mới. Bế quan và chuyên tu liên tiếp làm giảm phần thưởng thêm. Khi chuyên tu liên tiếp, phần tu vi do chuyên tu mang lại lần lượt còn 100%, 85%, 70%, 55% rồi 40%. Tu vi qua năm và kinh nghiệm công pháp giữ mức riêng. Làm một việc khác có tốn thời gian để về 100%. Bế quan dừng khi đầy tu vi. Chuyên tu 1, 5 hoặc 10 năm có thể dừng sớm khi có tin mới hoặc đủ điểm đột phá.</p>
 <p><b>Đèn tâm</b> · Trong Tu hành, chắt dầu hoặc gõ chuông. Dùng dầu để vận mạch, giảm phần tu vi mất khi trượt đột phá hoặc gửi di thư cho kiếp sau. Trong Hộ thân, bật Đan phòng thân nếu muốn tự dùng đan khi còn dưới 40% sinh lực lúc qua năm.</p>
 <p><b>Tiên lộ</b> · Tới Hậu kỳ bậc 7, kết đạo quả trong Đạo đồ. Từ Phúc địa, vào Tiên lộ thắp 3 nến mỗi tiểu cảnh. Đủ 9 nến, đầy tu vi và đủ dầu đèn thì qua Cầu sao. Ba bến là Tán Tiên, Địa Tiên và Thiên Tiên. Đi lại trên cầu miễn phí. Bậc mới giữ nguyên đạo quả và Phúc địa.</p>
 <p><b>Trắc linh căn</b> · Khi chọn đường tu, bạn được xem linh căn miễn phí một lần và thử lại tối đa ba lần. Mỗi lần thay kết quả trước đó. Kỹ năng công pháp cùng hệ tăng 100% uy lực, thêm 10 điểm phần trăm mỗi bậc. Khác hệ giảm 50%. Nghiên cứu đúng cặp chính và phụ trong ba năm rồi giải trận đồ để học Bí Pháp. Nâng cả hai bộ rồi vượt 10 đợt, mỗi đợt trên 400/500 điểm, để tăng một cấp Bí Pháp.</p>
 <p><b>Rủi ro đột phá</b> · Trượt tiểu kỳ mất một nửa tu vi kỳ này. Trượt đại cảnh giới mất 60% tu vi kỳ này, làm tròn lên, và chịu thương tổn bằng 50–70% máu tối đa. Mỗi lần trượt giúp lần sau dễ hơn. Tỉ lệ thành công tăng thêm 2–8 điểm phần trăm tùy bậc, tối đa 20 lần và không vượt giới hạn của kỳ đó. Xem ước tính số năm bế quan để lấy lại tu vi đã mất ngay trong bảng đột phá. Từ bậc 4/7, lôi kiếp đủ sức đoạt mạng khi còn ít sinh lực. Dưỡng thương hoặc kết Ấn hộ kiếp trước khi thử.</p>
 <p><b>Độ kiếp công pháp</b> · Linh, Huyền và Địa cần 300/500 điểm sau 5 nhịp. Trượt hoặc bỏ dở mất 5% ngưỡng kinh nghiệm. Với Thiên phẩm, vượt 400/500 điểm để giảm 40% máu và công của lôi ảnh. Luôn cần thắng trận để đột phá Thiên phẩm. Chạm khi hai viền trùng nhau. Chạm sớm mất điểm, chạm trễ nhận ít điểm hơn. Bỏ dở hoặc thất bại mất 15% kinh nghiệm của bậc đang luyện.</p>
 <p><b>Thần thông hiếm</b> · Từ bậc 5/7, mục Công pháp đổi thành Thần thông. Trong ngăn Thần thông, bấm Thiết lập ra trận. Chọn tối đa 6 chiêu chính và 2 dự phòng từ các phép đã học và chiêu cảnh giới. Chọn nhóm Chính hoặc Phụ. Kéo thẻ vào ô, hoặc chọn ô rồi chạm thẻ. Mỗi chiêu phụ có trợ lực riêng. Cùng loại chỉ tính mức cao nhất đủ điều kiện. Trong trận, xem lượt mở và hồi của từng chiêu. Mở Khai thông để học phép mới. Phép tu luyện và đi đường luôn có hiệu lực khi đã học.</p>
 <p><b>Lôi kiếp</b> · Tu vi dừng ở ngưỡng cảnh giới. Từ khi lên bậc 4/7 (tương đương Kim Đan), phải vượt lôi kiếp. Hai bậc đầu chia ba kỳ với 30%, 30% và 40% tu vi. Từ 3/7 đến 6/7, chọn Thăng Phúc địa để lên bậc. Ở bậc 7/7, đột phá hai tiểu kỳ trong Tu hành. Vượt kiếp mở Lôi Kiếm, tự gây thêm sát thương sau mỗi 4 lần ngươi ra tay.</p>
 <p>Mở Nhân vật → Mô tả để so sánh điểm cơ bản (nét đứt) với tổng điểm khi mặc trang bị (nét liền). Nhấn dấu hỏi khoanh tròn bên cạnh thuật ngữ để xem giải thích. Nhục thân tăng công khi giao đấu. Thân pháp giúp né đòn. Căn cơ thêm tu vi mỗi năm. Ngộ tính giúp bế quan. Khí vận tăng cơ hội tìm hào quang và bạo kích. </p><p>Ở hai bậc đầu, đột phá từ Sơ kỳ lên Trung kỳ được thêm 2 năm, từ Trung kỳ lên Hậu kỳ thêm 3 năm. Đột phá từ bậc 1 lên bậc 2 kéo dài thọ nguyên thêm 100 năm. Năm lần đột phá đại cảnh giới tiếp theo lần lượt thêm 200, 260, 320, 380 và 440 năm. Từ bậc 2 trở đi, cứ 5 điểm Thần thức cho thêm 1 năm khi vượt đại cảnh giới, tối đa 6 năm mỗi lần. Có thể rèn từng chỉ số ở Du ngoạn → Tu hành. Bế quan dài sẽ dừng khi có tin mới hoặc vừa đủ tu vi đột phá.</p>
 <p>Đọc tin ở đầu trang để gặp người và xem chuyện trong năm. Ngươi có thể trở về Du ngoạn mà chưa cần quyết định. Khi qua năm, lựa chọn bỏ qua cũng để lại dấu vết trong Nhật ký. Từ năm 35 tuổi, có thể quy ẩn tại Du ngoạn. Hết thọ nguyên thì đời này khép lại.</p>
 </details>
 <details><summary>Giao đấu, dùng đan và chữa thương</summary>
 <p>Đặt chiến thuật, tốc độ và ngưỡng dùng đan ở Nhân vật → Tự động chiến đấu hoặc trong trận. Khi máu thấp hơn ngưỡng, nhân vật uống một viên thay cho ra chiêu nếu còn đan. Mở Cài đặt sẽ tạm dừng trận. Vào Tu hành → Diễn võ để thử chiến thuật. Diễn võ, đấu trấn thủ bí cảnh và tái đấu trong Thư dưới gốc mai đều cho phép sống tiếp khi thua. Các trận khác có thể mất mạng.</p>
 <p><b>Giao đấu</b> · Ai có Thân pháp cao hơn sẽ ra tay trước. Nếu bằng nhau, bạn đi trước. Hai bên luân phiên, mỗi lượt chỉ một bên hành động. Khi chờ hồi chiêu, chỉ tính lượt của bên dùng chiêu. Mỗi đại cảnh giới chênh lệch giúp bên mạnh tăng 45% sát thương và chia sát thương nhận vào cho 1 + 0,55 × số bậc chênh lệch.</p>
 <p><b>Đạo đồ</b> · Từ Du ngoạn, chọn Tu hành rồi mở Đạo đồ để xem bảy bậc, vận linh tức và chọn năng lực. Mỗi kỳ thêm 1 điểm Đạo đồ, qua đại cảnh giới được thêm 1 điểm nữa. Mỗi bậc tiên thêm 2 điểm. Chọn sao trên Tinh đồ để xem đường học và chi phí. Mỗi năm hồi linh tức. Trong Chiến đấu tự động, chọn Dùng sớm hoặc Tùy cơ để tự thi triển thần thông. Ngươi vẫn có thể chọn tay cho đòn kế tiếp.</p>
 <p>Khi công pháp phát huy tác dụng, ấn của bộ đó sáng lên giữa hai đấu thủ. Xích Diệm Trảm có 50% cơ hội gây Cháy khi đánh trúng. Hai đòn trúng kế tiếp mỗi đòn gây thêm 8 sát thương. Cháy được làm mới khi kích hoạt lại.</p>
 <p><b>Đan hồi máu</b> · Ngọc Tủy Đan hồi 30% sinh lực tối đa, Huyết Phách Đan hồi 50%. Vào Phường thị → Đan dược để mua, rồi dùng trong Túi đồ. Trong trận, mở Cài đặt để chọn loại đan và ngưỡng tự uống. Mỗi lần uống tốn một lượt. Đổi loại đan vẫn phải chờ đủ hai lượt của ngươi. Đột phá đại cảnh giới thành công sẽ hồi đầy sinh lực theo mức tối đa mới.</p>
 <p><b>Dưỡng thương</b> · Mỗi điểm sinh lực tốn 2 linh thạch. Bạn có thể chọn mức máu cần hồi hoặc đặt số linh thạch muốn chi. Nếu thiếu tiền, thầy thuốc chỉ chữa phần bạn trả được. Uống đan dùng vật phẩm đã có.</p>
 </details>
 <details><summary>Công pháp và trang bị</summary>
 <p><b>Thanh danh</b> · Thanh danh từ −100 đến +100. Số âm thuộc Ma đạo, số dương thuộc Chính đạo, 0 là trung lập. Thanh danh thay đổi theo cách ngươi tu hành, mưu sinh, xử trí chuyện trên đường và giải quyết ủy thác. </p><p><b>Học công pháp.</b> Vượt thử thách của phái rồi tích 64 cống hiến (công trạng ở Tứ Châu) để đổi bí kíp riêng tại Đổi thưởng. Khi du ngoạn, chỉ vượt thử thách trong Đại cơ duyên mới có thể nhận bí kíp. Vào Công pháp → Công pháp sở hữu để chọn học. Lần đầu học miễn phí. Đổi bộ cùng hệ mất 10% tu vi hiện có, khác hệ mất 20%. Bấm Xem 5 cấp để cân nhắc trước khi học. </p><p>Khi đầy kinh nghiệm, tự bấm Đột phá. Thiên phẩm phải vượt lôi kiếp. Du ngoạn cho ít kinh nghiệm hơn chuyên tu. Công pháp Linh phẩm chỉ giúp bạn lên đến bậc ba. Dùng linh thạch để nâng phẩm và giữ độ tinh thông. Thiên phú Song thức hoặc thể chất Song mạch cho phép song tu với chi phí kinh nghiệm gấp ba. Ở kiếp mới, Song thức còn nhân đôi kinh nghiệm nhận được khi song tu.</p>
 <p><b>Bản mệnh</b> · Bạn có thể gắn với nhân vật cùng lúc một pháp bảo và một pháp khí. Mỗi món chỉ so hệ với món cùng loại của đối thủ. Khắc đúng hệ sẽ khóa kỹ năng của riêng món đó. Gỡ món nào chỉ trả phí cho món ấy.</p>
 <p>Trong Nhân vật, bấm ô vuông và cuộn danh sách bên trái để chọn đồ. Màu xanh chỉ phần tăng, màu đỏ chỉ phần giảm, tên gạch ngang là kỹ năng sẽ mất. Vào Xưởng chế tác & ấp trứng. Chọn từng món có chấm đỏ để xem và tắt báo riêng của món đó. Linh thú nở từ trứng. Túi đồ có 30 ô. Mua nhẫn ở Phường thị để mở rộng. Phi chu đi một năm mỗi chặng, bộ hành gấp đôi, truyền tống mất nửa thời gian làm tròn xuống. Phường thị nhập hàng theo lịch riêng từng nơi sau 1–3 năm. Mỗi năm có thể bán hai lô.</p>
 <p>Nguyên Thọ Đan kéo dài thọ nguyên thêm 10 năm. Có thể mua ở Phường thị hoặc đổi tại Tông môn với 240 cống hiến hay công trạng. Mở Túi đồ ngoài trận để dùng. Nếu còn chưa đầy 10 năm trước khi chạm trần 1.999 tuổi, ngươi vẫn giữ được viên đan.</p>
 <p>Từ bậc 5/7, Bến Vô Nhật trong Mưu sinh và Phường thị mở cửa. Chèo đò kiếm Thiên ngọc, đổi 10.000 linh thạch lấy một viên hoặc hoàn thành hai sự kiện Địa đồ cùng kỳ. Dùng ngọc để mua đan quý, trang bị cao cấp và chọn lối đi trong Chuyện bến.</p>
 </details>
 <details><summary>Tông môn và tình duyên</summary>
 <p>Vào Tông môn → Đổi thưởng để xem chức vụ và đổi vật phẩm. Vật tư, dược liệu và linh tủy vào kho Phúc địa. Túi dược tán, Hồi xuân đan và Tụ khí đan vào Túi đồ. Bí kíp đã đổi có thể học ở Công pháp.</p>
 <p>Khi gia nhập phái, ngươi được cộng 2 điểm vào sở trường của phái, thêm 1 điểm ở một chỉ số khác và bị trừ 2 điểm ở chỉ số còn lại ghi trên thẻ. Mỗi lần thăng chức tăng thêm 1 điểm sở trường. Rời phái sẽ gỡ cả ba thay đổi. Tứ Châu dùng quy tắc riêng. </p><p>Tại Làng Dâu và Biển Vong Triều, hoàn thành việc của phái để có công trạng xét thăng chức và cống hiến nộp khi khảo hạch hoặc đổi vật phẩm. Khi nhận thư, hãy đến nơi rồi mở Tông môn để giao. Tứ Châu có nghị sự, khảo hạch và kế vị riêng.</p>
 <p>Trong Tu tiên tự do, vào Tông môn → Thành viên. Nội môn xin học, Trưởng lão và Tông chủ nhận đệ tử. Quan môn nhận chức Trưởng lão dự bị hoặc Tông chủ dự bị theo sư phụ. Chức dự bị mở thêm quyền đổi thưởng. Vào Giải đấu để tranh ghế mỗi 10 năm, riêng ghế Tông chủ mỗi 50 năm. Ở các hành trình khác, mở Sư đồ. Gửi đệ tử đi hai năm, một năm nếu đã xây xong Cầu Qua Khe, hoặc giữ ở nhà sau khi truyền lại nghề để giúp việc. Ủy thác có hạn và hai cách giải quyết. Dùng vật tư trong Nội vụ để xây dựng. Luận kiếm có ba vòng, thua vẫn được thử lại.</p>
 <p>Tại bản đồ Thế lực trong Đại điện, Trưởng lão bỏ phiếu và Tông chủ ra lệnh. Chọn mỏ hoặc cửa ải để xem chi phí, chọn đất mình để điều quân bảo vệ. Bấm tên việc để trở lại Ủy thác. Trong Hậu viện có thể gia hạn một lần hoặc lập trận giữ máu. Xem kho trước khi đổi bảng việc. Luận kiếm cho phép gửi chiến thư và lĩnh phần thưởng chuỗi thắng sớm.</p>
 <h3>Tình duyên trong Tu tiên tự do</h3><p>Từ 18 tuổi, mỗi năm bạn có thể gặp người mới. Khí vận, lòng tin và quà tặng giúp tăng cơ hội thành công. Một lựa chọn mạo hiểm thất bại hoặc ba lần thất bại liên tiếp sẽ khép hẳn mối duyên đó. Sau hai năm, có thể gặp một người khác. Đạo lữ có thể giúp ngươi giải quyết ủy thác.</p>
 </details>
 <details><summary>Phúc địa và thời gian trong giới</summary>
 <p>Đạt 3/7 sẽ mở Phúc địa. Linh điền và linh thú tự sản xuất theo năm. Chọn giống, dùng Công phòng để luyện đan, bán hàng hoặc dựng trận. Cần tu vi, vật tư và linh tủy để thăng cấp. Chỉ trừ vật tư và linh tủy khi thành công.</p>
 <p>Chạm dòng phẩm để so tuổi với năm trong giới. Luân canh, chum ủ đan và chợ phiên chạy theo năm trong giới. Thương đoàn và pháp tắc vận tạm tính theo tuổi nhân vật. Pháp tắc đã ngộ dùng suốt kiếp. Chăm sóc nhiều năm sẽ dừng khi đến hạn giao thư hoặc giải quyết ủy thác. Chọn Vào Tông môn để xử lý trước khi qua năm. Nếu đang nhận việc của Hệ thống, lượt dài chừa một năm cho mỗi lần còn thiếu. Tìm dấu lạ trên Địa đồ rồi đưa cảnh đã thu về Phúc địa. Vào Hộ trận để chọn ấn kho hoặc xem rủi ro trước khi hứng lôi.</p>
 <p>Tư chất, phẩm của công pháp chính và Đan điển quyết định tốc độ thời gian trong Phúc địa. Sơ và Trung kỳ mỗi kỳ có một tiểu kiếp sau 50 năm trong giới. Hậu kỳ có đại kiếp sau 100 năm. Vượt kiếp mới được thử thăng cấp. Trượt kiếp phải đợi kỳ sau. Nếu chỉ trượt thăng cấp thì được giữ kết quả vượt kiếp. Dựng tối đa ba tầng hộ trận để giảm máu và công của lôi linh trong trận tiểu kiếp hoặc tăng cơ hội qua đại kiếp. Thất bại có thể tu sửa ngay hoặc chờ động thiên tự hồi phục.</p>
 <p>Từ bậc 3 đến 6, mỗi bậc có ba kỳ. Mỗi lần vượt tiểu cảnh giới ở bốn bậc này lần lượt thêm 10, 15, 20, 25 năm. Thọ nguyên tối đa là 1.999 năm.</p>
 <p>Đột phá đại cảnh giới sẽ mở thêm chức năng, giữ nguyên kho và dân cư, bắt đầu kỳ mới. Các mốc tiến hóa tính theo đại cảnh giới.</p>
 <ul>${[3,4,5,6].map(l=>'<li><b>Bậc '+(l+1)+'/7</b> · '+InnerWorld.unlock(l)+'.</li>').join('')}</ul>
 <p>Gạo linh là gạo chứa linh khí, dùng nuôi thú và nuôi dân trong Phúc địa. Đàn thú ăn trước dân làng. Nếu thiếu gạo linh, chuyển sang trồng lúa hoặc cho thôn nghỉ. Đạo lữ có từ 40 tin cậy giúp tiết kiệm 1 gạo linh mỗi năm. Thương đoàn có thể tiếp tế thẳng vào kho tông môn. Nguyện lực dùng để giữ trận, vận chuyển pháp tắc và kết trận Tam tài.</p>
 <p><b>Sau Tinh vân</b> · Mở Phúc địa → Tinh tú ở bậc 7/7. Thắp ba sao rồi kết trận Tam tài. Khi trận còn hiệu lực, dùng 6 tinh sa, 36 vật tư và 12 linh tủy để mở Tinh hà. Từ đây, mỗi chuyến thương đoàn về đem theo 2 tinh sa.</p>
 <p>Để mở <b>Vũ trụ</b>, hãy lập đủ ba thôn và đón thương đoàn từ hai tuyến khác nhau kể từ khi có Tinh hà. Cần thêm 12 tinh sa, 24 nguyện lực, 72 vật tư và 24 linh tủy. Có thể vận tạm hai pháp tắc cùng lúc, mỗi pháp tắc có hạn riêng. Số pháp tắc đã ngộ không bị giới hạn. Ở bậc 7 vẫn phải chống đại kiếp mỗi 100 năm trong giới.</p>
 </details>
 <details><summary>Tin báo, gieo điểm và kết quả</summary>
 <p><b>Gieo xúc xắc</b> · Gieo cao hơn mốc thì thành công. Bằng hoặc thấp hơn mốc thì thất bại. Ví dụ, với mốc 19 trên xúc xắc 100 mặt, từ 20 đến 100 là đạt. Vạch sáng đánh dấu kết quả, phần xanh là khoảng thắng.</p>
 <p><b>Thử chỉ số khi du ngoạn</b> · Trò chơi đã lấy một nửa chỉ số liên quan, làm tròn xuống rồi trừ vào mốc cần vượt. Bấm khi đang gieo để xem điểm ngay rồi bấm tiếp để xem phần thưởng.</p>
 <p>Bấm vào tổng tu vi hoặc kinh nghiệm để xem từng khoản. Chọn Xác nhận để tiếp tục tại mục vừa thao tác. Một biến cố bắt buộc có thể đưa ngươi vào trang truyện.</p>
 <p><b>Chấm đỏ</b> · Theo dấu từ thanh dưới tới nút đang sẵn sàng. Hạc giấy sẽ hỏi trước khi chỉ dẫn tính năng mới. Sau giao đấu, bấm Xác nhận để rời diễn biến trận.</p>
 </details>
 <details><summary>Hành trình và các mốc truyện</summary>
 <p>Vào <b>Du ngoạn → Địa đồ</b> để chọn một lãnh thổ. Mở Lộ trình để xem đường đi và số năm dự kiến. Chọn cách đi để xem chi phí, thời gian và điều kiện. Số năm tính theo số chặng và cách di chuyển. Khi đủ cảnh giới, có thể mở thêm cách ngự không. Có thể ghi địa chí mỗi miền một lần để nhận thưởng. Kiếp tự do không buộc theo một tuyến truyện.</p>
 <p><b>Tu hành và tuổi thọ</b> · Các việc ngắn tính bằng tháng. Bế quan, rèn căn cốt và đi đường dài vẫn tính bằng năm. Khi đi xa hoặc tu luyện lâu, hãy xem trước số năm ghi trên lựa chọn. Đột phá, xem thông tin, mua sắm, chế tạo và dùng đan ngoài trận không tự cộng tuổi. Khi tuổi thọ tăng theo cảnh giới hoặc nhờ sự kiện, giới hạn sống cũng đổi theo. Hãy xem số năm còn lại trước khi theo đuổi một kết cục.</p>${wHelp()}${guideSea()}<h3>Làng Dâu · Cổng đồng năm 39 tuổi</h3><p>Đến gặp Miên và Kha hoặc tìm mảnh chuông để mở đoạn truyện này. Bạn có thể bỏ qua cánh cổng. Câu chuyện vẫn có kết thúc riêng và nhân vật còn sống để tiếp tục đến hết thọ nguyên.</p>
 </details>
 <details><summary>Giữ bản lưu, phím tắt và cài đặt</summary>
 <p><b>Hồ sơ</b> · về trang chủ để đổi hồ sơ. Hồ sơ và các ô lưu nằm trong trình duyệt trên máy này. Hãy mở lại đúng trang và đúng hồ sơ để chơi tiếp. Dùng Sao lưu hồ sơ để chuyển năm ô hành trình và ba mốc thủ công sang máy khác.</p>
 <p>Trước khi đổi máy, vào <b>Bản lưu → Sao lưu hồ sơ</b> để tải tệp .vkk. Giữ mật khẩu bản sao riêng. Khi khôi phục, cả 5 ô hành trình và 3 mốc ở hồ sơ đích sẽ bị thay, kể cả ô trống. Với tệp JSON cũ, chọn <b>Nhập bản lưu</b>.</p>
 <p>Nhấn các phím 1–9 để chọn phương án. Nhấn Esc để đóng cửa sổ. Khi chữ đang hiện dần, lần chạm, nhấp, nhấn Enter hoặc phím cách đầu tiên chỉ hiện hết nội dung.</p>
 <p><b>Cài đặt</b> · Chọn cỡ chữ, chiều rộng khung game web, nhạc nền và tiếng hiệu ứng. Khi nhạc nền đang bật, game tự chuyển sang Lôi đình phá trận lúc khai chiến và trở lại bài đã chọn sau đoạn nhạc thắng hoặc thua. Có thể về màn hình tiêu đề từ đây.</p>
 </details>
 </div>`
 }
 if(type==='profile'&&Free.active()){
 title='Mô tả · '+esc(s.name);body=`${Gear.biography()}<div class="col"><div class="preview"><h3>Năng lực bẩm sinh và đường tu</h3><p><b>Đường tu · ${paths[s.path][0]}</b> — ${paths[s.path][1]}</p><p><b>Linh căn · ${roots[s.root][0]}</b> — ${roots[s.root][1]}</p><p><b>Nghề nghiệp</b> · ${Free.jobs()[s.job].join(' · ')}</p></div><h3>Địa chí · ${Free.count()}/16</h3><p>${s.free.marks.map(i=>Free.sites[i][0]).join(' · ')||'Chưa ghi miền đất nào'}</p><p>${Gear.petName()} · Đã thắng ${s.won} trận</p></div>`;
 }else if(type==='profile'){
 title='Mô tả · '+esc(s.name);body=`${Gear.biography()}<div class="col"><div class="preview"><h3>Năng lực bẩm sinh và đường tu</h3><p><b>Đường tu · ${paths[s.path][0]}</b> — ${paths[s.path][1]}</p><p><b>Linh căn · ${roots[s.root][0]}</b> — ${roots[s.root][1]}</p><p>Kỷ vật ban đầu · ${origins[s.origin][1]}</p></div>
 <hr class="wide"><p>Miên · ${s.mien} tình nghĩa ${s.vow?'· Đã hứa giữ chuông':''}<br>Kha · ${s.kha} tình nghĩa ${s.book?'· Đã công bố sổ làng':''}</p><p>${Gear.petName()}<br>Vũ khí +${s.weapon} · Pháp y +${s.robe} · Đã thắng ${s.won} trận</p><p>${['Chưa chọn tông môn','Thính Vân · Bế quan thuận lợi hơn (tối đa 25 tu vi/năm)','Hội Đèn Sông · Làm việc thêm 15 linh thạch','Tán tu · Du ngoạn thêm 8 tu vi'][s.sect]}</p></div>`;
 }
 if(type==='map'){
 title='Địa đồ · Chọn nơi tu hành';body=`<p>Di chuyển mất 1–3 năm. Biến cố chính có địa điểm riêng.</p><br><div class="choices two">${lands.map(([t,v],i)=>btn('land:'+i,`<div class="mini l${i}"></div><b>${t}${s.land===i?' · Hiện tại':''}</b><small>${v}</small>`,'','card land '+(s.land===i?'picked':''))).join('')}</div>`;
 }
 if(type==='shop'){
 title='Phường thị · '+s.coin+' linh thạch';body='<div class="col">'+[['Linh đan','Hồi '+healing()+' sinh lực khi dùng'],['Rèn vũ khí','+5 công lực'],['Gia cố pháp y','+22 máu tối đa và hiện tại'],['Tâm kinh','+3 ngộ tính']].map(([n,t],i)=>`<div class="spread product"><div><b>${n}</b><br><small>${t}</small></div>${btn('buy:'+i,price(i),'coin','primary',s.coin<price(i))}</div>`).join('')+'</div>';
 }
 if(type==='log'){title='Nhật ký · '+esc(s.name);body=logs()}
 if(type==='archive'){
   dlg.innerHTML=Birth.archive();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;return
 }
 dlg.innerHTML=`<div class="spread modalHead"><h2>${title}</h2>${ib('close','close','Đóng')}</div>${body}`;
 if(!dlg.open)dlg.showModal();
 if(type==='settings')dlg.scrollTop=0;
 if(type==='log')Reading.journal(dlg);
}
function begin(){randomDraft();draft.birthSet=1;draft.origin=0;draft.talents=[];draft.path=0;draft.campaign=1;draft.race=0;draft.carry=-1;draft.job=0;draft.diff=1;step=-1;mode='setup'}
function go(a){
 if(mode==='dawn'){Dawn.go(a);return}
 if(Rewarded.go(a))return;
 if(a==='resumeTask'){ResumeTask.open();return}
 if(gamePrompt.open||el('haloAward')?.open||el('termCard').open)return;
 if(a==='fateHall'){FateHall.open();return}
 if(a==='firstGuide'){FirstSteps.begin();return}
 if(a==='settings'){pop(a);return}
 if(dlg.open&&modal==='settings'&&a==='close'){dlg.close();return}
 if(dlg.open&&modal==='settings'&&(FxQuality.choose(a)||Reading.choose(a)))return;
 if(dlg.open&&modal==='settings'&&a.startsWith('setTextSize:')){
  const size=a.split(':')[1];
  if(!Object.hasOwn(textSizes,size))return;
  applyTextSize(size);
  for(const choice of dlg.querySelectorAll('.textOptions [data-do^="setTextSize:"]'))choice.setAttribute('aria-pressed',choice.dataset.do===a);
  try{localStorage.setItem(textSizeKey,size)}catch{notify('Cỡ chữ chỉ áp dụng trong phiên này.')}
  return
 }
 if(dlg.open&&modal==='settings'&&a==='sound'){
  sound=!sound;
  Soundscape.syncEffects();
  try{localStorage.setItem('vankiepky.effects',sound?'on':'off')}catch{}
  Soundscape.effect('tab');
  const button=dlg.querySelector('[data-do="sound"]');
  button.setAttribute('aria-pressed',sound);
  button.querySelector('span').textContent=sound?'· Bật':'· Tắt';
  return
 }
 if(a==='support'){Support.open();return}
 
 if(!Receipt.begin(a.split(":")[0]))return;
 if(Accounts.handle(a)||ProfileVault.go(a)||VanityShop.go(a)||Journeys.go(a))return;
 if(s&&!alive()&&LifeReview.go(a))return;
 let [id,v]=a.split(':'),i=Number(v);if(Treatment.go(id,i)||Stage27.handle(id,i,v)||Spirit26.go(id,i)||Ritual.go(id)||Birth.go(id,i,v)||mode==='play'&&(typeof Festivals!=='undefined'&&Festivals.go(id,i)||typeof Mining!=='undefined'&&Mining.go(id,i)||Artisan.go(id,i)||PaperCharms.go(id,i)||Stock.go(id,i)||SecretArts.go(id,i)||SecretStudy.go(id,i)||Dao.go(id,i)||Auto.go(id,i)||Life.go(id,i)||Gear.go(id,i)||Wander.go(id,i))||Desk.go(id,i)||echoGo(id,i)||slotAction(id,i)||navAction(id,i)||wUI(id,i))return;
 if(id==='close'){dlg.close();return}
 if(id==='full'){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>notify('Hãy dùng phím F11'));return}
 if(['help','profile','archive','log','files','map','shop'].includes(id)){pop(id);return}
 if(id==='export'){
 const u=URL.createObjectURL(new Blob([JSON.stringify(meta)],{type:'application/json'})),link=document.createElement('a');link.href=u;link.download='VanKiepKy-'+Date.now()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(u),3000);return;
 }
 if(id==='import'){el('file').click();return}
 if(id==='land'){s.land=i;if(seaMode())island().route='port';dlg.close();save();render();return}
 if(id==='buy'){buy(i);save();render();pop('shop');return}
 if(id==='home'){if(dlg.open&&modal==='settings')dlg.close();mode='home'}
 if(mode==='setup'){
 if(id==='rename')draft.name=pick(names);
 if(id==='random'){
 if(!step){draft.origin=rand(32);tab=Math.floor(draft.origin/8)}
 if(step===1){const a=[];while(a.length<3){let n=rand(48);if(!a.includes(n))a.push(n)}draft.talents=a;tab=Math.floor(a[0]/6)}
 if(step===3)draft.job=rand(6);
 }
 if(id==='tab')tab=i;
 if(['origin','path'].includes(id))draft[id]=i;
 if(id==='back'){if(step===-1)mode='home';else{step--;tab=step===0?Math.floor(draft.origin/8):step===1?-1:0}}
 if(id==='forward'){
 if(!step)draft.name=draft.name.trim()||pick(names);
 if(step<2||(step===2&&draft.campaign)){step++;tab=step===1?-1:0}
 else{
   Journeys.create();
   return
 }
 }
 }else if(mode==='play'&&alive()){
 const before=s.age;
 if(id==='choose')select(i);
 if(id==='act')action(i);
 if(id==='hit')strike(i);
 if(id==='level'){levelUp();chime(1);notify('Cảnh giới · '+Stage27.title())}
 if(id==='heal')heal();
 if(before!==s.age||!alive())window.scrollTo(0,0);
 save();
 }
 render();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-do]');
 if(!b||b.disabled||e.detail>1&&/^(buyKey:|gift:|unlockBirth:)/.test(b.dataset.do))return;
 const restore=WorkspacePosition.remember(b);
 go(b.dataset.do);
 restore?.()
});
document.addEventListener('keydown',e=>{if(mode!=='play'||dlg.open||e.repeat||e.ctrlKey||e.metaKey||e.altKey||!/^([1-9])$/.test(e.key))return;document.querySelectorAll('.scene .choice')[Number(e.key)-1]?.click()});
document.addEventListener('input',e=>{if(e.target.id==='hero')draft.name=e.target.value});
dlg.addEventListener('input',e=>{
 if(modal!=='settings'||e.target.id!=='settingsVolume')return;
 const volume=Soundscape.setVolume(e.target.valueAsNumber);
 dlg.querySelector('output[for="settingsVolume"]').value=volume+'%'
});
dlg.addEventListener('change',e=>{
 if(!dlg.open||modal!=='settings')return;
 const choice=e.target;
 if(choice.id==='settingsTheme')choice.value=Soundscape.select(Number(choice.value));
 if(choice.id==='settingsWidth'&&Object.hasOwn(frameWidths,choice.value)){
  applyFrameWidth(choice.value);
  try{localStorage.setItem(frameWidthKey,choice.value)}catch{notify('Chiều rộng chỉ áp dụng trong phiên này.')}
 }
});
// A failed write must never be presented as a successful migration or slot restore.
function restore26(copy,success){
 const prior={meta,s,mode};
 if(dlg.open)dlg.close();
 try{
   meta=copy;s=meta.run;mode=s?'play':'home';FirstSteps.attach();render();
   if(!save())throw Error('write');
 }catch{
   meta=prior.meta;s=prior.s;mode=prior.mode;render();
   askGame('Không thể mở hoặc ghi bản lưu',ProfileLock.warning()||'Tiến trình cũ được giữ nguyên. Hãy kiểm tra dung lượng trình duyệt.');
   return false
 }
 notify(success);return true
}
el('file').addEventListener('change',async e=>{
 const who=Accounts.session();if(!who)return;const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
 if(f.size>2000000)throw Error();const copy=JSON.parse(await f.text());if(who!==Accounts.session())return;if(!valid(copy))throw Error();
 askGame('Nhập bản lưu?','Bản nhập thay toàn bộ hành trình, điểm và ký ức trong hồ sơ. Ba mốc thủ công vẫn được giữ.','Nhập bản lưu',()=>restore26(copy,'Đã nhập bản lưu'));
 }catch{if(who===Accounts.session())askGame('Bản lưu không hợp lệ','Tiến trình cũ được giữ nguyên.')}
});
el('leaves').innerHTML=Array.from({length:15},(_,i)=>`<i style="left:${40+rand(76)}%;animation-delay:-${rand(20)}s;animation-duration:${13+rand(14)}s;scale:${.35+Math.random()}"></i>`).join('');
