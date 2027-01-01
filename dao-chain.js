'use strict';
// The previous star remains in the battle log. Only an uninterrupted battle can produce a chain.
const DaoChain=(()=>{
 const chains=[
  ['Kiếm hồi phong','Gây thêm 65% công. Sau Phong mạch hoặc Hàn triều, tăng thành 150%.',4],
  ['Thành đồng','Dựng khiên 12% máu tối đa. Sau Mầm xuân hoặc Diệp vũ, tăng thành 22%.',5],
  ['Hồi nguyên','Nạp 2 khí. Sau Đốt khí hoặc Hỏa vũ, nạp đầy và xóa chờ đan.',3],
  ['Hỏa vũ','Gieo 2 tầng Thiêu đốt. Sau Quy khí hoặc Hồi nguyên, thêm 120% công.',2],
  ['Hàn triều','Gieo Băng giá. Sau Tá lực hoặc Thành đồng, chặn thêm đòn kế.',1],
  ['Diệp vũ','Hồi 12% máu tối đa. Sau Lưu ảnh hoặc Kiếm hồi phong, thêm 60% công và 1 khí.',0],
  ['Kiếm phá vân','Thêm 90% công. Nối chiêu tăng thành 185% và nạp 1 khí.',[1,3]],
  ['Thiết thành','Dựng khiên 16% máu tối đa. Nối chiêu tăng thành 25% và chặn đòn kế.',[2,4]],
  ['Tụ linh quyết','Nạp 3 khí. Nối chiêu nạp đầy, xóa chờ đan và thêm 70% công.',[0,5]],
  ['Viêm ấn','Gieo 3 tầng Thiêu đốt. Nối chiêu thêm 150% công và 1 tầng Hỏa diễm.',[0,4]],
  ['Huyền băng ấn','Gieo Băng giá và dựng khiên 10% máu tối đa. Nối chiêu thêm 130% công và chặn đòn kế.',[1,3]],
  ['Xuân hồi cốc','Hồi 15% máu tối đa. Nối chiêu hồi 25%, nạp 2 khí và thêm 80% công.',[2,0]]
 ];
 const mastery=chains.length,moves=chains.concat(DaoMaster.moves);
 const nodes=k=>k<6?[2,8]:k<mastery?[4,10]:k<mastery+6?[6,12]:[14];
 const known=(z,k)=>sane(k,moves.length)&&nodes(k).some(n=>z?.stars?.includes(15*(k%6)+n));
 // Only the original chain skills can be a link or start a link.
 function linked(k,previous){
   if(!sane(k,mastery))return false;
   const from=chains[k][2];
   if(k<6)return previous===from||previous===from+7;
   if(!sane(previous,7+mastery)||previous===6)return false;
   return from.includes(previous<6?previous:(previous-7)%6)
 }
 function cast(k,previous,b,m,hit,factor){
   if(k>=mastery)return DaoMaster.cast(k-mastery,b,m,hit,factor);
   const name=moves[k][0],chain=linked(k,previous);
   m.notes.push((chain?'Liên chiêu · ':'Tinh chiêu · ')+name);
   const qi=n=>{b.qi=Math.min(5,b.qi+n)};
   const seed=(tag,n)=>(m.seeds??=[]).push([tag,n]);
   let power=0;
   switch(k){
     case 0:power=chain?150:65;break;
     case 1:DaoWard.shield(b,s.max*(chain?.22:.12),m.notes);break;
     case 2:qi(chain?5:2);if(chain)b.flow22.pillWait=0;break;
     case 3:seed('burn',2);if(chain)power=120;break;
     case 4:seed('frost',1);if(chain)factor=CombatEffects.block(m,name);break;
     case 5:DaoWard.recover(b,s.max*.12,m.notes,name);if(chain){power=60;qi(1)}break;
     case 6:power=chain?185:90;if(chain)qi(1);break;
     case 7:
       DaoWard.shield(b,s.max*(chain?.25:.16),m.notes);
       if(chain)factor=CombatEffects.block(m,name);
       break;
     case 8:
       qi(chain?5:3);
       if(chain){b.flow22.pillWait=0;power=70}
       break;
     case 9:seed('burn',3);if(chain){power=150;seed('flame',1)}break;
     case 10:
       seed('frost',1);DaoWard.shield(b,s.max*.1,m.notes);
       if(chain){power=130;factor=CombatEffects.block(m,name)}
       break;
     case 11:
       DaoWard.recover(b,s.max*(chain?.25:.15),m.notes,name);
       if(chain){qi(2);power=80}
       break
   }
   return [hit+Math.floor(s.atk*power/100),factor]
 }
 return {moves,mastery,known,linked,cast}
})();
