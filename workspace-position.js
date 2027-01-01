'use strict';
// A redraw replaces the clicked node and its scroll containers. Only follow the
// same control within the same view. Story, battle and navigation own their focus.
const WorkspacePosition=(()=>{
 const levels=button=>{
   const nodes=[];
   for(let el=button.parentElement;el&&el!==app;el=el.parentElement){
     nodes.push(el);
     if(el===dlg)break
   }
   return nodes
 };
 function remember(button){
   if(mode!=='play'||!s||s.battle||s.outcome16||s.victory18)return;
   const inDialog=dlg.open;
   const root=inDialog?dlg:button.closest('.desk:not(.report21,.d-duel) .paper:not(.folio23)');
   if(!root||!root.contains(button)||button.closest('.threadTabs')||
      /^(?:tab-|hallPage:|hvPage:|hvBack$|domZoom:|domRoad$|domWorld$|valleySite:|peerOpen:|close$|accept$)/.test(button.dataset.do))return;
   const owner=s,age=s.age,tab=Desk.currentTab(),panel=modal;
   const selector='button[data-do="'+CSS.escape(button.dataset.do)+'"]';
   const index=Array.from(root.querySelectorAll(selector)).indexOf(button);
   const offsets=levels(button).map(el=>({x:el.scrollLeft,y:el.scrollTop,tag:el.tagName,open:el.tagName==='DETAILS'&&el.open}));
   return ()=>{
     if(button.isConnected||mode!=='play'||s!==owner||s.age!==age||s.battle||s.outcome16||s.victory18||
        Desk.currentTab()!==tab||dlg.open!==inDialog||inDialog&&modal!==panel)return;
     const nextRoot=inDialog?dlg:app.querySelector('.desk:not(.report21,.d-duel) .paper:not(.folio23)');
     const target=nextRoot?.querySelectorAll(selector)[index];
     if(!target||!target.isConnected||target.closest('[hidden]'))return;
     // Respect explicit focus moves by individual views (puzzles, guides, etc.).
     if(![document.body,dlg,target].includes(document.activeElement))return;
     const parents=levels(target);
     if(parents.length!==offsets.length||parents.some((el,i)=>el.tagName!==offsets[i].tag))return;
     for(let i=parents.length-1;i>=0;i--)if(offsets[i].open)parents[i].open=true;
     parents.forEach((el,i)=>{
       const {x,y}=offsets[i];
       if(y&&!el.scrollTop)el.scrollTop=y;
       if(x&&!el.scrollLeft)el.scrollLeft=x
     });
     if(!target.disabled&&target.getClientRects().length)target.focus({preventScroll:true})
   }
 }
 return {remember}
})();
