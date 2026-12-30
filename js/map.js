import {locations,events,eventById,locationById,categories} from '../data/story.js';
import {subscribe,selectGroup,selectEvent} from './events.js';
export async function initMap(){
 const L=window.L;
 const map=L.map('map',{scrollWheelZoom:false,zoomSnap:0.5,minZoom:1,maxZoom:10,worldCopyJump:false,maxBounds:[[-80,-180],[85,180]],maxBoundsViscosity:0.8,attributionControl:true});
 map.attributionControl.setPrefix('Leaflet');
 map.attributionControl.addAttribution('Natural Earth / QGIS');
 const worldBounds=L.latLngBounds([[-48,-150],[67,158]]);
 const overview=()=>map.fitBounds(worldBounds,{padding:[15,15],animate:false});
 overview();
 // local geographical data, no external tile or network dependency
 try {
   const data=await fetch(new URL('../data/world.geojson',import.meta.url)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});
   L.geoJSON(data,{interactive:false,style:{color:'#6a6b86',weight:0.65,fillColor:'#34334c',fillOpacity:0.92}}).addTo(map).bringToBack();
 }catch(error){document.querySelector('#map-status').textContent='რუკის ფონი ვერ ჩაიტვირთა; მარკერები მაინც ხელმისაწვდომია.'}
 const markers=new Map(),places=document.querySelector('#place-list');
 function group(loc){return events.filter(e=>e.location===loc.id)}
 function pick(loc){selectGroup(group(loc).map(e=>e.id),loc.name+' — '+loc.country,'map')}
 function makePopup(loc){
  const root=document.createElement('div');root.className='popup-content';
  const h=document.createElement('h3');h.textContent=loc.name+' · '+loc.country;root.append(h);
  group(loc).forEach(e=>{const b=document.createElement('button');b.type='button';b.className='popup-event';b.textContent=e.year+' — '+e.title;b.addEventListener('click',()=>selectEvent(e.id,'map-popup'));root.append(b)});
  return root;
 }
 locations.forEach(loc=>{
  const icon=L.divIcon({className:'story-marker',html:'<span></span>',iconSize:[26,26],iconAnchor:[13,13]});
  const marker=L.marker([loc.lat,loc.lng],{icon,title:loc.name,keyboard:true,riseOnHover:true,alt:loc.name}).addTo(map).bindPopup(()=>makePopup(loc),{maxWidth:290});
  marker.on('click',()=>pick(loc));
  markers.set(loc.id,marker);
  const b=document.createElement('button');b.className='place-button';b.type='button';b.dataset.location=loc.id;
  const title=document.createElement('strong');title.textContent=loc.name;
  const desc=document.createElement('small');desc.textContent=loc.country+' · '+group(loc).length+' მოვლენა';
  b.append(title,desc);b.addEventListener('click',()=>pick(loc));places.append(b);
 });
 document.querySelector('#map-overview').addEventListener('click',()=>{map.closePopup();overview()});
 let last='';
 subscribe(s=>{
  const e=eventById[s.activeId],loc=locationById[e.location];
  markers.forEach((marker,id)=>{
   const el=marker.getElement();if(el){el.classList.toggle('selected',id===loc.id);el.classList.toggle('muted',!!s.filterIds&&!s.filterIds.some(eventId=>eventById[eventId].location===id))}
  });
  places.querySelectorAll('button').forEach(b=>{b.classList.toggle('selected',b.dataset.location===loc.id);b.setAttribute('aria-pressed',String(b.dataset.location===loc.id))});
  document.querySelector('#active-place').textContent=loc.name+' · '+loc.country;
  document.querySelector('#active-coordinate').textContent=loc.lat.toFixed(4)+'°, '+loc.lng.toFixed(4)+'°';
  if(s.origin!=='init'&&s.origin!=='clear'&&(last!==loc.id||s.origin==='map')){
   map.setView([loc.lat,loc.lng],5,{animate:!matchMedia('(prefers-reduced-motion: reduce)').matches});
   markers.get(loc.id).openPopup();
  }
  last=loc.id;
 });
 new ResizeObserver(()=>map.invalidateSize({pan:false})).observe(document.querySelector('#map'));
 return map;
}
