function newChapters(){
 const decks=[
 [2,'Tứ Châu','Đời tự do · 60–72 năm','Người bán giấy bảo ngươi đặt tay lên địa đồ. Bốn mạch đất đang đập yếu dần. Một đời người liệu đủ để nối lại cả bốn?','Tông môn • Gia tộc • 10 kết cục riêng','atlas l0'],
 [1,'Biển Vong Triều','Hải trình · 36 năm','Từ một hòn đảo đã chìm, ngươi nhận được thư chính tay mình viết sau ba mươi sáu năm. Bốn hải ấn còn nằm rải rác ngoài khơi.','Bốn đảo • Tháp Chìm • 8 kết cục riêng','tidePic l3'],
 [0,'Làng Dâu','Truyện phân nhánh · 24 năm','Ngươi mang bánh về cho mẹ. Bến còn, đò còn, cả làng đã chìm sau một tiếng chuông. Chỉ Miên và Kha chịu tin lời ngươi.','Hai người bạn cũ • 24 kỳ ngộ • 8 kết cục riêng','l0']];
 return `<div class="shell">${header('Chọn thiên truyện')}<section class="sheet chooser volume"><div class="spread"><div><div class="eyebrow">Luân hồi · Kiếp ${meta.lives+1}</div><h2>Kiếp này, ngươi đi đâu?</h2></div>${btn('back','Quay lại','back')}</div><div class="campaigns">${decks.map(([i,t,k,d,x,style])=>btn('campaign:'+i,`<div class="cover ${style}"><div class="place"><small>${k}</small><h2>${t}</h2></div></div><div class="blurb"><p>${d}</p><small>${x}</small><strong>Chọn thiên truyện　→</strong></div>`,'','campaign')).join('')}</div>
 <div class="spread wrap"><small>Ba thiên truyện dùng chung ký ức luân hồi. Hãy ghi mốc để giữ lượt đang chơi trước khi nhập thế.</small>${btn('files','Bản lưu','save')}</div></section></div>`
}
function profileFace(i,large=false){
 return `<span aria-hidden="true" class="face ${large?'large':''}" style="background-position:${(i%4)*100/3}% ${Math.floor(i/4)*100}%"></span>`
}
const wAreas={main:'Thiên hạ',train:'Tu hành',craft:'Mưu sinh',node:'Địa mạch',folk:'Nhân duyên',guild:'Tông môn',tales:'Kỳ ngộ',close:'Kết kiếp'};
function wLeft(){
 const w=s.w,n=Stage27.need(),can=alive()&&!s.battle,cost=breakCost();
 return `<aside class="sheet side oceanSide"><div class="spread"><h2>${esc(s.name)}</h2><span class="badge">${Stage27.title()}</span></div>
 <small>${professions[s.job][0]} · ${paths[s.path][0]} · ${roots[s.root][0]} linh căn</small>
 ${meter('Sinh lực',s.hp,s.max,'hp')}${n?meter('Tu vi',s.xp,n):'<p>Tu vi · '+s.xp+'</p>'}
 <div class="stats">${['atk','mind','good','coin','herb','ore','pill','renown'].map(k=>`<div class="stat spread"><span>${icon(({herb:'leaf',ore:'shard',renown:'crown'})[k]||k)} ${k==='renown'?'Danh vọng':labels[k]}</span><b>${k==='renown'?w.renown:s[k]}</b></div>`).join('')}</div>
 <div class="col">${n?btn('level',s.xp>=n?(s.hp<=cost?'Cần hồi máu':'Đột phá · −'+cost+' máu'):'Cần '+(n-s.xp)+' tu vi','mountain','primary wide',!can||s.hp<=cost||s.xp<n||!!w.marks):''}
 ${btn('heal','Dùng đan · +'+healing()+' máu','pill','wide',!can||!s.pill||s.hp>=s.max)}
 ${btn('profile','Hồ sơ & pháp khí','person','wide')}</div>
 <div class="slot"><small>${w.gear>=0?relics[w.gear][0]:'Chưa có pháp khí'}</small><small>${w.plus} bùa</small>${s.pet?'<small>Bạch Lộc</small>':''}</div>
 <div class="compact">${esc(Guild.summary())}<br>${esc(Folk.summary())}</div></aside>`;
}
function wOption(c,i,friend){
 let sub=c.sub||'';
 if(c.lock)sub=String(c.lock)+(sub?' · '+sub:'');
 const portrait=friend&&i<8?profileFace(i):'<span class="key">'+(i<9?i+1:'↩')+'</span>';
 return btn('choose:'+i,portrait+'<span><b>'+esc(c.t)+'</b>'+(sub?'<small>'+esc(sub)+'</small>':'')+'</span>','','choice'+(friend&&i<8?' friend':'')+(c.t==='Về hành trình'?' comeback':''),!!c.lock);
}
function wScreen(){
 const w=s.w,b=s.battle,a=s.land,scene=alive()&&!b?current():null;
 const forced=wGate()||!!w.marks||s.age>=w.limit,area=forced?'event':w.area;
 const t=alive()?b?'Giao đấu · Lượt '+(b.turn+1):scene.title:ends[s.ending][0];
 const friend=area==='folk'&&w.folk.view===-1,person=area==='folk'&&w.folk.view>=0;
 const two=scene&&(scene.options.length>=5||area==='main')&&area!=='tales';
 let inner=alive()?b?arena():`<div class="worldStory">${person?profileFace(w.folk.view,true):''}<p class="story">${esc(scene.body)}</p></div>
 <div class="choices ${two?'two':''}">${scene.options.map((v,i)=>wOption(v,i,friend)).join('')}</div>`:
 `<div class="ending"><div class="eyebrow">Kết cục ${s.ending+1}/26 · +${s.reward} mảnh ký ức</div><p class="story">${ends[s.ending][1]}</p><p>${Stage27.title()} · ${w.renown} danh vọng · ${Tales.solved()} kỳ ngộ trọn vẹn</p><div class="row wrap">${btn('archive','Luân hồi các','book')+btn('new','Kiếp mới','leaf','primary')}</div></div>`;
 const heading=!alive()?'HỒI KẾT':b?'THỬ THÁCH':forced?w.marks?'ĐỘT PHÁ':'THIÊN MỆNH':wAreas[area].toUpperCase();
 const hint=!alive()?'Mở Luân hồi các để nâng chỉ số.':b?'Dự báo đã tính giáp và uy áp. Thủ thế để tích khí.':w.marks?'Chọn một tâm pháp, không mất năm.':w.cargo?'Giao hàng tại '+wTitles[w.cargo.to]+' · Còn '+w.cargo.left+' năm. Tới nơi, chọn Mưu sinh.':s.xp>=Stage27.need()?'Đủ tu vi. Đột phá ở bảng nhân vật rồi chọn tâm pháp.':s.age<22?'Bắt đầu với Tu hành để đột phá hoặc Nhân duyên để tìm tri kỷ.':weathers[w.weather][1];
 return `<div class="shell ocean world">${header('Tứ Châu · Kiếp '+(meta.lives+Number(alive())),true)}
 <div class="grid">${wLeft()}<section class="sheet scene"><div class="painting atlas l${a}"><div class="stamp">${s.age} tuổi</div><div class="place"><small>${heading}　·　${weathers[w.weather][0].toUpperCase()}</small><h2>${esc(t)}</h2></div></div>
 <div class="countdown">${btn('destiny','Đích đến','crown','plain')}<span>${wTitles[a]} · ${w.region[a]}/100</span>${btn('ledger','Sổ đời','book','plain')}</div>
 <div class="text">${inner}</div></section><aside class="sheet diary"><div class="spread"><h3>Nhật ký đời ta</h3>${ib('log','book','Đọc nhật ký')}</div>
 <div class="goal"><b>Thọ nguyên ${s.age}/${w.limit} · ${Tales.solved()}/8 kỳ ngộ</b>${hint}</div>
 ${logs()}</aside></div></div>`
}
const wHelp=()=>`<h3>Tứ Châu · Đời tự do</h3><p>Ngươi bắt đầu ở tuổi 18. Mở <b>Đích đến</b> để xem điều kiện từng kết cục. Từ năm 40 tuổi, ngươi có thể tiếp tục chơi hoặc quy ẩn để chọn một đoạn kết đã mở. Đến năm 62 tuổi, ngươi có cơ hội sống thêm 12 năm. Xem tuổi thọ trong Sổ đời. Khi tuổi thọ thay đổi, các lựa chọn và thời hạn cũng thay đổi theo. Hãy lưu lại trước khi thử việc nguy hiểm.</p><p><b>Đi lại và thời gian</b> · Mở Địa đồ, chọn vùng rồi xem số năm, chi phí và điều kiện của tuyến trước khi xác nhận. Thời gian tùy khoảng cách và cách đi. Bế quan, gặp người, quyết định trong truyện và kết thúc trận thường làm ngươi thêm tuổi. Hãy xem thời gian dự kiến trước khi đi đường hoặc tu luyện nhiều năm. Xem thông tin, chế tạo, đột phá và dùng đan ngoài trận không tốn năm.</p><p><b>Bạn bè</b> · Gặp người tại chỗ hoặc gửi thư đi xa. Đạt 65 hảo cảm để thành tri kỷ. Muốn ngỏ lời kết đạo lữ, ngươi cần 85 hảo cảm và đã cùng người đó giải quyết chuyện riêng. Từ tuổi 25, nếu có đạo lữ hoặc hai tri kỷ, có thể nhận người trưởng thành làm truyền nhân. Theo dõi quan hệ trong Sổ đời.</p><p><b>Tông môn và kỳ ngộ</b> · Gia nhập tông môn, nhận nhiệm vụ và dự kỳ khảo hạch để thăng chức. Mỗi vùng có hai câu chuyện, mỗi chuyện ba chặng. Chuẩn bị ở chặng hai để có thêm lựa chọn cuối truyện. Vài năm sau, mở Sổ đời để xem tin mới.</p><p><b>Mưu sinh và giao đấu</b> · Ở Mưu sinh, thu hái, hộ tống hoặc nhận đơn. Đến đúng vùng rồi chọn Giao hàng để hoàn thành đơn. Ở Phường thị, mỗi vùng có lịch nhập hàng riêng. Mỗi năm ngươi có thể bán tối đa hai lô hàng trên toàn bản đồ. Xây cơ sở và rèn đồ tại quầy tương ứng. Muốn chữa địa mạch, mở vùng đó rồi dùng cách cứu tế, nguyên liệu, tri kỷ hoặc giao đấu phù hợp. Trong Tu hành, bế quan lấy tu vi, đột phá rồi chọn tâm pháp. Mỗi đường tu có bí chiêu riêng. Ngươi có thể dùng bùa đã chế tạo trong trận. Hết sinh lực trong thử thách có thể khiến kiếp này kết thúc.</p>`;
function wShow(type){
 if(mode!=='play'||!wMode()||!['map','profile','destiny','shop','ledger'].includes(type))return false;
 const w=s.w;let title,body;
 if(type==='map'){
 title='Địa đồ Tứ Châu';
 body=`<p>Di chuyển mất 1–3 năm. Mỗi vùng có hai kỳ ngộ riêng. Phồn thịnh càng cao, vật tư càng rẻ.</p><br><div class="choices two">${provinces.map(([t,,bonus],i)=>btn('travel:'+i,`<div class="mini atlas l${i}"></div><b>${t}${i===s.land?' · Hiện tại':''}</b><small>Phồn thịnh ${w.region[i]}/100 · ${w.sites[i]?'Đã trấn mạch':'Mạch hở'}<br>${bonus}<br>${w.cargo?.to===i?'Điểm giao hàng · ':''}${Folk.details().filter(p=>p.desc.includes(t)).map(p=>esc(p.name)).join(' · ')}</small>`,'','card land '+(i===s.land?'picked':''))).join('')}</div>`;
 }
 if(type==='destiny'){
 title='Đích đến · '+s.age+'/'+w.limit+' tuổi';
 body=`<div class="col"><p>Đủ điều kiện sẽ mở kết cục tương ứng khi quy ẩn. Có thể tiếp tục chuẩn bị đến năm ${w.limit} tuổi. Hình thoi đặc đánh dấu lựa chọn đã mở.</p><div class="preview">Đơn đã giao ${w.missions} · Địa mạch ${w.sites.reduce((a,b)=>a+b,0)}/4 · Tri kỷ ${Folk.best()} · Thắng ${s.won} trận</div><div class="endGrid">${wGoals().map(([ok,t],i)=>'<div><b>'+(ok?'◆ ':'◇ ')+t+'</b><br><small>'+worldEnd[i][2]+'</small></div>').join('')}</div>${btn('retire',s.age<40?'Có thể quy ẩn từ 40 tuổi':'Xem lựa chọn kết kiếp','leaf','primary',!alive()||s.age<40||!!w.marks||!!s.battle)}${wHelp()}</div>`;
 }
 if(type==='ledger'){
 title='Sổ đời · '+esc(s.name);
 body=`<div class="col"><h3>Cố nhân</h3><div class="endGrid">${Folk.details().map((d,i)=>`<div class="row">${profileFace(i,true)}<div><b>${esc(d.name)} · ${d.age}</b><br><small>${esc(d.desc)}<br>Hảo cảm ${d.bond}/100</small></div></div>`).join('')}</div>
 ${[Folk,Guild,Tales].map((o,i)=>'<h3>'+['Gia phả','Tông môn','Chuyện bốn phương'][i]+'</h3><b>'+esc(o.summary())+'</b>'+o.chronicle().map(x=>'<p class="preview">'+esc(x)+'</p>').join('')).join('')}</div>`;
 }
 if(type==='shop'){
 title='Phường thị · '+wTitles[s.land];body=`<div class="resources">${s.coin} linh thạch　·　${s.herb} sen　·　${s.ore} quặng　·　${w.plus}/3 bùa</div><div class="endGrid">${wGoods().map(([n,e,,v,lock],i)=>btn('wbuy:'+i,`<b>${n}</b><small>${lock||gains(e)}${v?'<br>'+v:''}</small>`,'','card',!!(lock||allowed(e)))).join('')}</div>`;
 }
 if(type==='profile'){
 title='Mô tả · '+esc(s.name)+' · '+diffNames[s.diff];const passive=wBonus();
 body=`${Gear.biography()}<div class="col"><div class="preview"><b>${Birth.originName(s)} · ${paths[s.path][0]} · ${roots[s.root][0]} linh căn</b><p>${paths[s.path][1]} ${roots[s.root][1]}</p><p>${techniques[s.path].join(' · ')}</p></div><p>${wJobs()[s.job].join(' · ')}</p>
 <p>Hỗ trợ từ tông môn và gia đình mỗi năm · Tu vi +${xpGain(passive.xp||0)} · Linh thạch +${passive.coin||0} · Máu +${passive.hp||0} · Công trong trận +${passive.atk||0}</p>
 <h3>Pháp khí · ${w.inv.length}/6</h3><small>Chế tạo tại Phường thị. Mỗi lần chỉ dùng một pháp khí, có thể đổi ngoài trận.</small><div class="endGrid">${w.inv.map(i=>card('wequip:'+i,Stock.supply(relics[i][0])+relics[i][0],relics[i][1],w.gear===i,!!s.battle||!alive())).join('')}</div>
 <h3>Tâm pháp</h3>${w.arts.map(i=>'<p><b>'+arts[i][0]+'</b> · '+arts[i][1]+'</p>').join('')}<small>Vũ khí +${s.weapon} · Pháp y +${s.robe} · Thắng ${s.won} trận · Tháp ${w.tower}/9</small></div>`;
 }
 const pos=dlg.open?dlg.scrollTop:0;modal=type;dlg.innerHTML=`<div class="spread modalHead"><h2>${title}</h2>${ib('close','close','Đóng')}</div>${body}`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=pos;return true;
}
function wJobs(){
 return [['Hải thương','Hộ tống thêm 14 linh thạch, nhận 23 linh thạch thêm khi giao hàng. Bán vật tư được giá hơn.'],['Dược sư','Thu hái thêm 2 sen. Luyện đan được thêm một viên.'],['Khí sư','Thu hái thêm 2 quặng. Tiết kiệm 1 quặng khi rèn và xây.'],['Đấu giả','Khởi đầu thêm 5 công lực. Thắng trận nhận 2 sen và 2 quặng.'],['Du sĩ','Tăng thêm hảo cảm khi giao lưu, hồi thêm 4 máu mỗi năm.'],['Ẩn tu','Bế quan thuận lợi hơn (tối đa 25 tu vi cơ bản/năm).']]
}
function wUI(id,i){
 if(id==='ledger'||id==='destiny'){pop(id);return true}
 if(id==='travel'){s.land=i;s.w.area='main';s.w.tales.view=-1;s.w.folk.view=-1;s.w.guild.view='hall';dlg.close();save();render();return true}
 if(id==='retire'){s.w.area='close';dlg.close();save();render();return true}
 if(id==='wbuy'){wTrade(i);save();render();pop('shop');return true}
 if(id==='wequip'){s.w.gear=s.w.gear===i?-1:i;save();render();pop('profile');return true}
 return false;
}
