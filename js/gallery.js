import {events,eventById,locationById,mediaById,categories,sources} from '../data/story.js';
import {selectEvent,stepEvent,subscribe} from './events.js';
export function initGallery(){
  const picture=document.querySelector('#gallery-image');
  const thumbs=document.querySelector('#gallery-thumbs');
  const prev=document.querySelector('#gallery-prev'),next=document.querySelector('#gallery-next');
  const dots=events.map(e=>{
    const b=document.createElement('button');b.type='button';b.className='gallery-dot';b.title=e.year+' — '+e.title;
    b.setAttribute('aria-label',e.year+' — '+e.title);
    b.addEventListener('click',()=>selectEvent(e.id,'gallery'));thumbs.append(b);return b;
  });
  prev.addEventListener('click',()=>stepEvent(-1));next.addEventListener('click',()=>stepEvent(1));
  document.querySelector('#gallery').addEventListener('keydown',ev=>{
    if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();stepEvent(ev.key==='ArrowLeft'?-1:1)}
  });
  let last='';
  subscribe(s=>{
    const e=eventById[s.activeId],m=mediaById[e.image],l=locationById[e.location],c=categories[e.category];
    if(last!==e.id){
      picture.dataset.cell=m.cell; picture.setAttribute('aria-label',m.alt);
      picture.classList.remove('reveal'); void picture.offsetWidth; picture.classList.add('reveal');
      document.querySelector('#gallery-year').textContent=e.year;
      document.querySelector('#gallery-title').textContent=e.title;
      document.querySelector('#gallery-description').textContent=e.description;
      document.querySelector('#gallery-location').textContent=l.name+' · '+l.country;
      document.querySelector('#gallery-category').textContent=c.label;
      document.querySelector('#gallery-category').style.setProperty('--cat',c.color);
      document.querySelector('#image-caption').textContent=m.label+' — AI ილუსტრაცია, არა საარქივო ფოტო';
      const link=document.querySelector('#gallery-source');link.href=sources[e.source].url;link.textContent=sources[e.source].name;
      last=e.id;
    }
    const sequence=s.filterIds||events.map(e=>e.id);
    document.querySelector('#gallery-count').textContent=(sequence.indexOf(e.id)+1)+' / '+sequence.length;
    dots.forEach((d,i)=>{const active=events[i].id===e.id;d.classList.toggle('active',active);d.setAttribute('aria-current',String(active));d.hidden=!!s.filterIds&&!s.filterIds.includes(events[i].id)});
  });
}
