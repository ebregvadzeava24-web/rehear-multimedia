import {events,locationById,categories} from '../data/story.js';
import {subscribe,selectEvent} from './events.js';
export function initTimeline(){
 const list=document.querySelector('#timeline-list');
 const buttons=events.map(e=>{
  const b=document.createElement('button');
  b.className='timeline-event';b.type='button';b.style.setProperty('--cat',categories[e.category].color);
  const y=document.createElement('span');y.className='event-year';y.textContent=e.year;
  const detail=document.createElement('span');detail.className='event-detail';
  const h=document.createElement('strong');h.textContent=e.title;const small=document.createElement('small');small.textContent=locationById[e.location].name+' · '+categories[e.category].label;
  detail.append(h,small);b.append(y,detail);b.addEventListener('click',()=>selectEvent(e.id,'timeline'));list.append(b);return b;
 });
 subscribe(s=>{
  buttons.forEach((b,i)=>{
   const active=events[i].id===s.activeId;const match=!s.filterIds||s.filterIds.includes(events[i].id);
   b.classList.toggle('active',active);b.classList.toggle('excluded',!match);
   b.setAttribute('aria-pressed',String(active));
   if(active&&s.origin!=='init'){
     const top=b.getBoundingClientRect().top-list.getBoundingClientRect().top+list.scrollTop;const end=top+b.offsetHeight;
     if(top<list.scrollTop || end>list.scrollTop+list.clientHeight)list.scrollTo({top:Math.max(0,top-list.clientHeight/2+b.offsetHeight/2),behavior:'smooth'});
   }
  });
 });
}
