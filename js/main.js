import {initGallery} from './gallery.js';
import {initTimeline} from './timeline.js';
import {initMap} from './map.js';
import {initChart} from './chart.js';
import {initAudio} from './audio.js';
import {subscribe,clearFilter} from './events.js';
import {events,locations,eventById,locationById,sources} from '../data/story.js';
initGallery();initTimeline();initChart();initMap();initAudio();
document.querySelector('#event-total').textContent=events.length;
document.querySelector('#place-total').textContent=locations.length;
document.querySelector('#year-range').textContent=events[0].year+'–'+events.at(-1).year;
document.querySelector('#clear-filter').addEventListener('click',clearFilter);
subscribe(s=>{
  const e=eventById[s.activeId];
  document.querySelector('#selection-label').textContent=s.filterIds?s.filterLabel+' · '+s.filterIds.length+' მოვლენა':e.year+' · '+locationById[e.location].name+' — '+e.title;
  document.querySelector('#clear-filter').hidden=!s.filterIds;
});
const sourceList=document.querySelector('#source-list');
Object.values(sources).forEach(s=>{const a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=s.name;sourceList.append(a)});
const nav=document.querySelectorAll('nav a');
new IntersectionObserver(entries=>{
 entries.forEach(e=>{if(e.isIntersecting){nav.forEach(a=>a.classList.toggle('current',a.hash==='#'+e.target.id))}});
},{rootMargin:'-18% 0px -58% 0px'}).observe(document.querySelector('#history'));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)nav.forEach(a=>a.classList.toggle('current',a.hash==='#'+e.target.id))}),{rootMargin:'-18% 0px -55% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>observer.observe(s));
