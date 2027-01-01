const diffNames=['Ngắm cảnh','Hành đạo','Nghịch thiên','Địa ngục tu tiên'];
function difficultyPick(village=false){
 const text=['Địch giảm 20% máu và công. Hợp để tìm hiểu truyện.','Sức mạnh địch ở mức tiêu chuẩn. Có thể đi hết truyện bằng con đường hòa bình.','Địch tăng 32% máu và công. Thêm 1 mảnh ký ức khi kết kiếp.',
   'Máu và công cơ bản của địch gấp 2–5 lần ngươi theo cảnh giới, Thiên kiêu gấp 10. Mỗi đòn thứ ba của Thiên kiêu mạnh gấp đôi. Thủ thế đúng lúc để chặn đòn và trả lại 8% máu tối đa của địch.'];
 const choices=village?[1,3]:[0,1,2,3];
 return '<h3>Độ khó giao đấu</h3><div class="picks">'+choices.map(i=>btn('diff:'+i,diffNames[i],'',i===draft.diff?'picked':'')).join('')+'</div><p class="preview">'+text[draft.diff]+'</p>'
}
function validSea(r){
 if(r.campaign===3)return Free.valid(r);if(r.campaign===2)return !r.sea&&wValid(r);if(r.w)return false;if(!r.campaign)return !r.sea&&r.age<2000;
 const z=r.sea,arr=(v,n,h)=>Array.isArray(v)&&v.length===n&&v.every(x=>sane(x,h));
 return r.campaign===1&&z&&sane(r.job,6)&&sane(r.diff,diffNames.length)&&materialsFit(r)&&arr(z.steps,4,4)&&arr(z.friends,4,60000)&&arr(z.base,3,3)&&sane(z.abyss,7)&&sane(z.marks,r.level+1)&&sane(z.comp+1,5)&&sane(z.gear+1,7)&&sane(z.trade,6000)&&sane(z.loot,2000)&&Array.isArray(z.flags)&&z.flags.every(x=>typeof x==='string')&&Array.isArray(z.arts)&&z.arts.every(i=>sane(i,12))&&Array.isArray(z.inv)&&z.inv.every(i=>sane(i,6))&&['port','life','plot','deep','last'].includes(z.route)&&!(z.route==='plot'&&z.steps[r.land]===3)&&(!r.battle||sane(r.battle.pattern,5)&&(['exercise','road24','promise30','realmKeeper','skyRival','bookTrial','havenTrial'].includes(r.battle.tag)||['seal','tower','last'].includes(r.battle.type)))
}
function campaignPick(){
 return `<div class="shell">${header('Chọn thiên truyện')}<section class="sheet chooser"><div class="spread"><div><div class="eyebrow">Khởi đầu · Kiếp ${meta.lives+1}</div><h2>Kiếp này, ngươi đi đâu?</h2></div>${btn('back','Quay lại','back')}</div>
 <div class="campaigns">${[[1,'Biển Vong Triều','36 năm · Tự do khám phá','Triều đen sẽ nhấn chìm bốn đảo. Ngươi có thể tự tay rèn một thành nổi, lập liên minh hoặc theo tiếng hát xuống đáy biển.','6 nghề · 4 đảo · 6 tầng tháp · 8 kết cục riêng'],[0,'Làng Dâu','24 năm · Cốt truyện phân nhánh','Sau một tiếng chuông, cả làng biến mất khỏi ký ức của mọi người. Cùng Miên và Kha lần theo dấu tích một giao ước cũ.','24 kỳ ngộ · 2 cố nhân · 8 kết cục riêng']].map(([i,t,k,d,x])=>btn('campaign:'+i,`<div class="cover ${i?'tidePic l3':'l0'}"><div class="place"><small>${k}</small><h2>${t}</h2></div></div><div class="blurb"><p>${d}</p><small>${x}</small><strong>Chọn thiên truyện　→</strong></div>`,'','campaign')).join('')}</div>
 <small>Hai thiên truyện dùng chung ký ức luân hồi. Bấm Nhập thế sẽ thay lượt đang chơi. Có thể lưu mốc trước khi đổi truyện.</small></section></div>`;
}
function professionPick(){
 const jobs=draft.campaign===3?Free.jobs():draft.campaign===2?wJobs():professions;
 return `<div class="shell">${header(draft.campaign===3?'Tu tiên tự do':draft.campaign===2?'Tứ Châu':'Biển Vong Triều')}<section class="sheet setup"><div class="spread"><div><div class="eyebrow">Bước 05 / 05</div><h2>Nghề mưu sinh</h2></div>${btn('random','Gieo ngẫu nhiên','dice')}</div>
 <div class="cards career">${jobs.map(([t,v],i)=>card('job:'+i,t,v,draft.job===i)).join('')}</div>
 ${Seasons.picker(draft)}
 ${difficultyPick()}
 <div class="spread bottom">${btn('back','Quay lại','back')}<small>${esc(draft.name)} · ${paths[draft.path][0]} · ${jobs[draft.job][0]}</small>${btn('forward','Nhập thế','next','primary')}</div></section></div>`
}
function talentText(i,v,d){if(BirthCatalog.current(d)&&BirthCatalog.talent(i))return BirthCatalog.talent(i)[1]+' · '+Stats.names[BirthCatalog.talent(i)[0]]+' +2';if(d.campaign===3)return ({25:'Người quen ở bến tặng thêm 16 linh thạch',26:'Bạn cũ tặng thêm 16 linh thạch',28:'Ghi địa chí thêm 9 linh thạch',17:'Thắng thú thêm '+xpGain(20)+' tu vi',30:'Thắng thú thêm 12 linh thạch'}[i]||v);if(d.campaign===2)return ({17:'Thắng trận thêm 10 tu vi',22:'Hộ tống thêm 17 linh thạch',23:'Tĩnh dưỡng tăng 5 sinh lực tối đa',25:'+25 hảo cảm với Mộc Miên',26:'+25 hảo cảm với Đỗ Khả',28:'Thăm và gửi thư thêm 4 hảo cảm',30:'Thắng trận thêm 12 linh thạch'}[i]||v);return !d.campaign?v:({17:'Thắng trận nhận thêm 10 tu vi',22:'Chở hàng thu thêm 17 linh thạch',25:'+2 tình nghĩa với Hải Đường',26:'+2 tình nghĩa với Nghi',30:'Thắng trận nhận thêm 12 linh thạch'}[i]||v)}
function guideSea(){return `<h3>Biển Vong Triều · Đại triều năm 52 tuổi</h3><p>Nhập thế ở tuổi 16. Mở <b>Địa đồ</b> để chọn đảo; xem thời gian và điều kiện tuyến trước khi đi. Theo câu chuyện của từng đảo qua ba hồi để tìm hải ấn. Hành động làm phát sinh kết quả thường qua một năm; đi đảo mất số năm theo tuyến. Bế quan nhiều năm sẽ cho biết thời gian dự kiến. Đột phá, mua sắm, chế tạo, đổi trang bị và dùng đan ngoài trận không tốn năm.</p>
 <p><b>Thu thập hải ấn</b> · Có thể giúp người trên đảo qua <b>Mưu sinh → Gặp người trên đảo</b>; đạt 6 tình nghĩa để nhờ họ giải quyết hồi cuối. Cũng có thể chuẩn bị vật tư cho từng đảo: Bến Lụa cần 207 linh thạch; Liên Trì cần 11 sen và 2 đan; Xích Nham cần 12 quặng và 57 linh thạch; Vực Lam cần 13 ngộ tính và 55 tu vi.</p>
 <p><b>Chuẩn bị giao đấu</b> · Vào Tu hành để bế quan, đột phá và chọn tâm pháp. Mỗi đường tu có bí chiêu riêng, dùng một lần mỗi trận mà không tốn khí. Đánh thủ lĩnh đảo để lấy pháp bảo; thắng ở Tháp Chìm để nhận chiến lợi phẩm đổi lấy tài nguyên. Chọn người đồng hành và pháp bảo trong Hồ sơ. Trận đánh có nhiều lượt nhưng thời gian của trận tính một năm.</p>
 <p><b>Chọn kết cục</b> · Thu đủ bốn hải ấn để có thể gọi đại triều sớm. Muốn lập liên minh, chở hàng ít nhất ba chuyến và giữ 300 linh thạch. Muốn dựng thành nổi, nâng cả ba công trình lên bậc 2. Mở <b>Đích đến</b> để xem các điều kiện khác. Đại triều đến năm 52; nếu không nhận lời, người sống sót dựng bến mới và nhân vật tiếp tục cuộc đời. Tuổi 52 là mốc truyện, không phải giới hạn thọ nguyên.</p>`}
function oceanSide(){
 const n=Stage27.need(),z=island(),bc=breakCost();
 return `<aside class="sheet side oceanSide"><div class="spread"><h2>${esc(s.name)}</h2><span class="badge">${Stage27.title()}</span></div><small>${professions[s.job][0]} · ${paths[s.path][0]} · ${roots[s.root][0]} linh căn</small>
 ${meter('Sinh lực',s.hp,s.max,'hp')}${n?meter('Tu vi',s.xp,n):'<p>Độ Kiếp · '+s.xp+' tu vi</p>'}
 <div class="stats">${['atk','mind','good','coin','herb','ore','pill'].map(k=>`<div class="stat spread"><span>${icon(k==='herb'?'leaf':k==='ore'?'shard':k)} ${labels[k]}</span><b>${s[k]}</b></div>`).join('')}<div class="stat spread"><span>${icon('crown')} Hải ấn</span><b>${seals()}/4</b></div></div>
 <div class="col">${n?btn('level',s.xp>=n?(s.hp<=bc?'Cần hồi máu':'Đột phá · −'+bc+' máu'):'Cần '+(n-s.xp)+' tu vi','mountain','primary wide',!alive()||!!s.battle||s.hp<=bc||s.xp<n||!!z.marks):''}
 ${btn('heal','Dùng đan · +'+healing()+' máu','pill','wide',!!s.battle||!alive()||!s.pill||s.hp>=s.max)}
 ${btn('profile','Hồ sơ & đồng hành','person','wide')}</div>
 <div class="slot"><small>${z.gear>=0?relics[z.gear][0]:'Chưa có pháp bảo'}</small><small>${z.comp>=0?isles[z.comp][1]:'Độc hành'}</small>${s.pet?'<small>Bạch Lộc</small>':''}</div>
 <div class="spread"><small>Tâm pháp · ${z.arts.length}</small><small>Tháp · ${z.abyss}/6</small></div></aside>`;
}
function oceanPlay(){
 const b=s.battle,z=island(),p=alive()&&!b?seaPage():null;
 const land=b?.type==='last'||!alive()?3:p?.land??s.land,title=!alive()?ends[s.ending][0]:b?'Giao đấu · Lượt '+(b.turn+1):p.title;
 const intro=!alive()?'KẾT KIẾP':b?'THỦY CHIẾN':z.marks?'ĐỘT PHÁ':s.age===52||z.route==='last'?'HỒI CUỐI':mainYears.includes(s.age)?'BIẾN CỐ':isles[land][1].toUpperCase()+'　·　TÌNH NGHĨA '+z.friends[land];
 const inner=!alive()?`<div class="ending"><div class="eyebrow">Kết cục ${s.ending+1}/26 · +${s.reward} mảnh ký ức</div><p class="story">${ends[s.ending][1]}</p><p>${Stage27.title()} · ${seals()} hải ấn · Thắng ${s.won} trận</p><div class="row wrap">${btn('archive','Luân hồi các','book')+btn('new','Kiếp mới','leaf','primary')}</div></div>`:b?arena():`<p class="story">${p.body}</p><div class="choices ${p.options.length>=5&&s.age<52&&z.route!=='last'?'two':''}">${p.options.map((v,i)=>choice('choose',i,v.t,v.sub,v.lock)).join('')}</div>`;
 return `<div class="shell ocean">${header('Biển Vong Triều · Kiếp '+(meta.lives+Number(alive())),true)}
 <div class="grid">${oceanSide()}<section class="sheet scene"><div class="painting tidePic l${land}"><div class="stamp">${s.age} tuổi</div><div class="place"><small>${intro}</small><h2>${title}</h2></div></div>
 <div class="countdown">${btn('goals','Đích đến','crown','plain')}<div class="steps">${isles.map((x,i)=>`<span title="${x[0]} · ${z.steps[i]}/3" class="${z.steps[i]===3?'lit':''}">${z.steps[i]===3?'◆':'◇'}</span>`).join('')}</div><b>${alive()?'Còn '+(52-s.age)+' năm':'Đã khép lại'}</b></div>
 <div class="text">${inner}</div></section><aside class="sheet diary"><div class="spread"><h3>Nhật ký hải trình</h3>${ib('log','book','Đọc nhật ký')}</div>
 <div class="goal"><b>${isles[s.land][0]} · ${z.steps[s.land]===3?'Đã giữ ấn':z.steps[s.land]+'/3 hồi'}</b>${!alive()?'Mở Luân hồi các để nâng chỉ số.':b?'Thủ thế tích khí trước đòn lớn. Xem dự báo sát thương.':z.marks?'Chọn một tâm pháp cho kiếp này.':Stage27.next()&&s.xp>=Stage27.need()?'Đã đủ tu vi. Hãy đột phá khi còn đủ máu.':z.steps[s.land]===3?'Chọn Địa đồ để thăm đảo khác hoặc xem Đích đến.':isles[s.land][3]+'.'}</div>
 ${logs()}</aside></div></div>`;
}
function oceanDialog(type){
 if(mode!=='play'||!seaMode()||!['goals','shop','profile','map'].includes(type))return false;
 const z=island();let title,body;
 if(type==='map'){
 title='Hải đồ · Chọn đảo';body=`<p>Đổi đảo mất 1–3 năm. Mỗi đảo có ba hồi. Biến cố chính diễn ra theo tuổi.</p><br><div class="choices two">${isles.map(([t,n,,,q],i)=>btn('land:'+i,`<div class="mini tidePic l${i}"></div><b>${t}${s.land===i?' · Hiện tại':''}　${z.steps[i]===3?'◆':'◇ '+z.steps[i]+'/3'}</b><small>${q}<br>${n} · Tình nghĩa ${z.friends[i]}<br>${isles[i][3]}</small>`,'','card land '+(s.land===i?'picked':''))).join('')}</div>`;
 }
 if(type==='goals'){
 title='Đích đến · '+seals()+'/4 hải ấn';
 const list=[['Liên minh hải cảng',z.trade+' / 3 chuyến hàng　·　'+s.coin+' / 300 linh thạch',z.trade>=3&&s.coin>=300],['Thành nổi','Ba công trình bậc 2　·　'+z.base.join(' / '),Math.min(...z.base)===2],['Đồng ca','Mỗi người bạn cần 4 tình nghĩa　·　'+z.friends.join(' / '),Math.min(...z.friends)>=4],['Bá chủ','Công đức không dương　·　Hiện có '+s.good,s.good<=0],['Bí mật kiếp trước','Nhớ người viết thư năm 16 tuổi · Công đức '+s.good+'/8',z.flags.includes('memory')&&s.good>=8],['Thần triều','Thắng trận cuối　·　'+enemyStats('last')[0]+' máu',true]];
 body=`<div class="col"><p class="preview">Có thể kiếm hải ấn, chọn một kết cục sớm hoặc sống tiếp sau đại triều.</p>${list.map(([n,t,ok])=>`<div class="product"><b>${ok?'◆':'◇'} ${n}</b><br><small>${t}</small></div>`).join('')}${guideSea()}</div>`;
 }
 if(type==='shop'){
 title='Xưởng & thương hội';body=`<div class="resources">${s.coin} linh thạch　·　${s.herb} sen　·　${s.ore} quặng　·　${s.pill} đan</div><div class="endGrid">${offers().map(([n,e,,lock,v],i)=>btn('make:'+i,`<b>${n}</b><small>${lock||gains(e)}${v?'<br>'+v:''}</small>`,'','card',!!(lock||allowed(e)))).join('')}</div><p><small>Đơn giá thay đổi theo mùa. Giao dịch và xây dựng không mất năm.</small></p>`;
 }
 if(type==='profile'){
 title='Mô tả · '+esc(s.name)+' · '+diffNames[s.diff];body=`${Gear.biography()}<div class="col"><div class="preview"><b>${Birth.originName(s)} · ${paths[s.path][0]} · ${professions[s.job][0]}</b><br>${paths[s.path][1]} ${professions[s.job][1]}<br>${roots[s.root][0]} · ${roots[s.root][1]}　|　Thắng ${s.won} trận</div>
 <p><b>${techniques[s.path][0]}</b> · ${techniques[s.path][1]}</p><h3>Đồng hành</h3><small>Đạt 4 tình nghĩa để mời một người. Có thể thay đổi ngoài trận.</small><div class="endGrid">${isles.map((x,i)=>card('comp:'+i,x[1]+' · '+z.friends[i],['Chở hàng thêm 9 linh thạch','Hồi thêm 4 máu mỗi năm','Tăng 6 công trong trận','Khởi đầu trận thêm 1 khí'][i],z.comp===i,z.friends[i]<4||!!s.battle||!alive())).join('')}</div>
 <h3>Pháp bảo · ${z.inv.length}/6</h3><small>Thắng thủ lĩnh từng đảo hoặc chinh phục tháp tầng 3 và 6. Chỉ dùng một món mỗi trận.</small><div class="endGrid">${z.inv.map(i=>card('gear:'+i,Stock.supply(relics[i][0])+relics[i][0],relics[i][1],z.gear===i,!!s.battle||!alive())).join('')}</div>
 <h3>Tâm pháp</h3>${z.arts.map(i=>'<p><b>'+arts[i][0]+'</b> · '+arts[i][1]+'</p>').join('')}<small>Vũ khí +${s.weapon} · Pháp y +${s.robe}</small></div>`
 }
 const pos=dlg.open?dlg.scrollTop:0;modal=type;
 dlg.innerHTML=`<div class="spread modalHead"><h2>${title}</h2>${ib('close','close','Đóng')}</div>${body}`;if(!dlg.open)dlg.showModal();dlg.scrollTop=pos;return true;
}
function navAction(id,i){
 if(id==='campaign'){draft.campaign=i;step=0;tab=0;render();return true}
 if(id==='job'||id==='diff'){
   if(mode==='setup'&&sane(i,id==='job'?6:diffNames.length)){draft[id]=i;render()}
   return true
 }
 if(id==='goals'){pop('goals');return true}
 if(id==='make'){transact(i);save();render();pop('shop');return true}
 if(id==='comp'||id==='gear'){island()[id]=island()[id]===i?-1:i;save();render();pop('profile');return true}
 return false;
}

function skillChoice(){
 if(!seaMode()&&!wMode())return '';
 const [t,v]=techniques[s.path];
 return choice('hit',4,t,'Một lần mỗi trận · '+v,s.battle.used?'Đã dùng trong trận này':'')+(wMode()?choice('hit',5,'Bùa hộ mệnh','Đánh, đỡ 50%, tích 1 khí · Còn '+s.w.plus,s.w.plus?'':'Cần chế bùa ở chợ'):'');
}
function slotRead(i){
 try{const raw=Accounts.read('.slot.'+i);if(raw){const copy=JSON.parse(raw);if(valid(copy))return copy}}catch{}return null;
}
function bookmarks(){
 let rows='';
 for(let i=1;i<=3;i++){
 const b=slotRead(i),r=b?.run;
 const info=r?esc(r.name)+' · '+r.age+' tuổi · '+(r.campaign===3?'Tu tiên tự do':r.campaign===2?'Tứ Châu':r.campaign?'Biển Vong Triều':'Làng Dâu'):'Chưa dùng';
 rows+='<div class="spread wrap product"><div><b>Mốc '+i+'</b>　'+info+'</div><div class="row">'+btn('mark:'+i,'Ghi','','',!s||!storage)+btn('restore:'+i,'Mở','','',!r)+'</div></div>';
 }
 return '<div class="col"><h3>Ba mốc lưu thủ công</h3>'+rows+'<small>Mở mốc sẽ thay nhân vật trong ô hiện tại. Xuất JSON lưu cả 5 ô hành trình và ký ức chung.</small><h3>Bản tự lưu</h3></div>';
}
function restoreJourney(copy,i){
 const run=Journeys.snapshot(copy.run,copy.book);
 const resume=sutra=>restore26({...meta,run,sutra},'Đã trở về mốc '+i);
 const books=Object.values(copy.sutra||{});
 if(!books.length)return resume(meta.sutra);
 // Early 1.5 bookmarks could contain several shelves with no source slot.
 const possible=books.length===1?books:books.filter(b=>b.life===run.chapters?.life);
 if(possible.length!==1){
   askGame('Chưa rõ ký ức của mốc','Mốc cũ có nhiều hành trình. Giữ nguyên ký ức ô hiện tại và chỉ mở nhân vật '+run.name+'?', 'Chỉ mở nhân vật',()=>resume(meta.sutra));
   return
 }
 return resume({...meta.sutra,[Journeys.index()]:possible[0]})
}
function slotAction(id,i){
 if(id==='mark'){
 if(!s)return true;
 const owner=Accounts.session(),suffix='.slot.'+i;
 let original;
 try{original=Accounts.read(suffix)}catch{askGame('Không thể đọc mốc','Hãy xuất bản lưu để giữ tiến trình.');return true}
 const write=()=>{
   if(owner!==Accounts.session())return;
   try{
     if(!ProfileLock.writable()){askGame('Không thể ghi mốc',ProfileLock.warning());return}
     if(Accounts.read(suffix)!==original){askGame('Mốc lưu đã đổi','Hãy xem lại mốc trước khi ghi.');return}
     const bookmark={...meta,run:Journeys.snapshot(s,meta.book),journeys:undefined,sutra:{0:NextLife.shelf()}};
     localStorage.setItem(Accounts.scope()+suffix,JSON.stringify(bookmark));pop('files')
   }catch{askGame('Không thể ghi mốc','Hãy xuất bản lưu để giữ tiến trình.')}
 };
 if(slotRead(i))askGame('Ghi đè mốc '+i+'?','Kiếp hiện tại sẽ thay thế nhân vật đã lưu ở mốc này.','Ghi đè',write);
 else write();
 return true;
 }
 if(id==='restore'){
 const copy=slotRead(i);if(copy?.run)askGame('Quay về mốc '+i+'?',meta.journeys?'Thay nhân vật trong ô '+(Journeys.index()+1)+' bằng '+copy.run.name+' và khôi phục Chuyện ba đời nếu có trong mốc. Các ô khác và ký ức chung vẫn được giữ.':'Thay tiến trình và ký ức bằng bản đã ghi.','Mở mốc',()=>meta.journeys?restoreJourney(copy,i):restore26(copy,'Đã trở về mốc '+i));
 return true;
 }
 return false;
}
