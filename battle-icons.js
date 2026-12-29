'use strict';
const BattleIcons=(()=>{
 const paths={
   block:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM7 12H17',
   shield:'M12 2L21 6V11Q21 18 12 22Q3 18 3 11V6ZM12 6L16 11L12 16L8 11Z',
   attack:'M3 21L8 16M4 12L12 20M7 15L16 4L21 3L20 8L10 17',
   heal:'M9 3H15V9H21V15H15V21H9V15H3V9H9Z',
   burn:'M12 2Q21 8 20 15Q19 22 12 22Q3 22 4 11L8 14Q11 10 12 2ZM12 13Q7 20 12 22Q17 20 12 13Z',
   bleed:'M12 2C10 6 5 11 5 15A7 7 0 1 0 19 15C19 11 14 6 12 2ZM9 15Q9 18 12 18',
   frost:'M12 2V22M3 7L21 17M21 7L3 17M9 4L12 7L15 4M9 20L12 17L15 20M3 11L7 9L6 5M18 19L17 15L21 13M18 5L17 9L21 11M3 13L7 15L6 19',
   poison:'M8 3H16M10 3V9L4 18Q3 21 7 21H17Q21 21 20 18L14 9V3M7 14L17 14M10 17H11M14 18H15',
   reflect:'M9 4L3 10L9 16M3 10H14Q21 10 21 19M14 21H21V14',
   lock:'M6 10V8A6 6 0 0 1 18 8V10M4 10H20V21H4ZM12 14V17',
   crit:'M14 2L3 14H10L9 22L21 9H14Z',
   revive:'M12 21L3 12C-1 5 8 0 12 7C16 0 25 5 21 12ZM12 9V15M9 12H15',
   wound:'M12 21L3 12C-1 5 8 0 12 7C16 0 25 5 21 12ZM12 7L9 12H15L12 16',
   charge:'M4 19L12 11L20 19M4 11L12 3L20 11',
   guard:'M3 5L21 5L20 15L12 22L4 15ZM8 12L11 15L17 9'
 };
 function symbol(row,small){
   const tag=row.count||row.turns;
   return '<span class="battleSigil '+(row.harm?'bane':'boon')+'" title="'+esc(row.name)+'">'+
     '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(paths[row.kind]||paths[row.harm?'wound':'charge'])+'"/></svg>'+
     (small&&tag?'<sub>'+tag+'</sub>':'')+'</span>'
 }
 function rail(rows,enemy){
   if(!rows.length)return '';
   const side=rows.filter(row=>!!row.enemy===enemy);
   if(!side.length)return '<div class="sigilRail"></div>';
   const extra=n=>side.length>n?'<span class="sigilMore at'+n+'">+'+(side.length-n)+'</span>':'';
   return btn(enemy?'enemyEffects':'heroEffects',side.slice(0,6).map(row=>symbol(row,true)).join('')+extra(3)+extra(6),'','sigilRail',false,
     (enemy?'Hiệu ứng của đối thủ':'Hiệu ứng của ngươi')+' · '+side.map(r=>r.name).join(', '))
 }
 function entry(row){
   const info=[row.count?'×'+row.count:'',row.turns?row.turns+' lượt':''].filter(Boolean);
   return '<li>'+symbol(row,false)+'<div><b>'+esc(row.name)+'</b>'+
     (info.length?' <em>'+info.join(' · ')+'</em>':'')+'<p>'+esc(row.detail)+'</p></div></li>'
 }
 function side(rows,enemy,name){
   const own=rows.filter(r=>!!r.enemy===enemy);
   const list=harm=>{
     const selected=own.filter(r=>!!r.harm===harm);
     return selected.length?'<h4 class="'+(harm?'bane':'boon')+'">'+(harm?'Bất lợi':'Có lợi')+'</h4><ul>'+selected.map(entry).join('')+'</ul>':''
   };
   return '<section><h3>'+(enemy?'Địch':'Ngươi')+' · '+esc(name)+'</h3>'+
     (own.length?list(false)+list(true):'<p>Chưa có hiệu ứng.</p>')+'</section>'
 }
 function panel(b,enemyFirst){
   const rows=CombatEffects.rows(b);
   const hero=side(rows,false,s.name),enemy=side(rows,true,b.name);
   return '<div class="spread modalHead"><h2>Hiệu ứng · Lượt '+(b.turn||1)+'</h2>'+ib('close','close','Đóng')+'</div>'+
    '<div class="effectSheet">'+(enemyFirst?enemy+hero:hero+enemy)+'</div>'
 }
 return {rail,panel}
})();
