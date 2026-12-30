import {events,eventById} from '../data/story.js';
export const bus = new EventTarget();
let state = {activeId:events[0].id, filterIds:null, filterLabel:'', origin:'init'};
export const getState=()=>({...state,filterIds:state.filterIds?[...state.filterIds]:null});
function publish(patch,origin){
  state={...state,...patch,origin};
  bus.dispatchEvent(new CustomEvent('story:change',{detail:getState()}));
}
export function selectEvent(id,origin='external'){
  if(!eventById[id]) return;
  const clear=state.filterIds && !state.filterIds.includes(id);
  publish({activeId:id,...(clear?{filterIds:null,filterLabel:''}:{})},origin);
}
export function selectGroup(ids,label,origin){
  const unique=events.filter(e=>ids.includes(e.id)).map(e=>e.id);
  if(!unique.length) return;
  publish({activeId:unique.includes(state.activeId)?state.activeId:unique[0],filterIds:unique,filterLabel:label},origin);
}
export function clearFilter(){publish({filterIds:null,filterLabel:''},'clear')}
export function stepEvent(direction){
  const ids=state.filterIds || events.map(e=>e.id);
  const i=ids.indexOf(state.activeId);
  selectEvent(ids[(i+direction+ids.length)%ids.length],'gallery');
}
export function subscribe(fn){bus.addEventListener('story:change',e=>fn(e.detail));fn(getState())}
