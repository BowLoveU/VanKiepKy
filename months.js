'use strict';
// Age and all annual deadlines stay integral. Each settlement consumes at most
// twelve months. Multi-year plans already settle one year at a time and may stop early.
const Calendar22=(()=>{
 const cost=Object.freeze({heal:1,pass:1,record:2,visit:2,gather:2,good:2,wander:3,
   outing:3,escort:4,drill:4,route:4,pair:6});
 const current=(r=s)=>r.month22??0;
 const stamp=(r=s)=>12*r.age+current(r);
 const valid=r=>r.month22===undefined||sane(r.month22,12);
 const label=n=>n%12?n+' tháng':n/12+' năm';
 const ageAfter=n=>s.age+Math.floor((current()+n)/12);
 function settle(n){
   const first=current(),sum=first+n;
   s.month22=sum%12;
   SeasonDial.queue(s,first,n);
   return sum>=12
 }
 return {cost,current,stamp,valid,label,ageAfter,settle}
})();
