import {events,categories,eventById} from '../data/story.js';
import {subscribe,selectGroup} from './events.js';
export function initChart(){
 const d3=window.d3;
 const periods=[
  {label:'1900–1949',start:1900,end:1949},
  {label:'1950–1969',start:1950,end:1969},
  {label:'1970–1989',start:1970,end:1989},
  {label:'1990–2021',start:1990,end:2021}
 ];
 const keys=Object.keys(categories);
 const rows=periods.map(p=>({...p,...Object.fromEntries(keys.map(k=>[k,events.filter(e=>e.year>=p.start&&e.year<=p.end&&e.category===k).length]))}));
 const chart=document.querySelector('#chart');const legend=document.querySelector('#chart-legend');
 keys.forEach(k=>{
   const b=document.createElement('button');b.type='button';b.className='chart-key';b.style.setProperty('--cat',categories[k].color);b.setAttribute('aria-pressed','false');
   b.textContent=categories[k].label+' · '+events.filter(e=>e.category===k).length;
   b.addEventListener('click',()=>selectGroup(events.filter(e=>e.category===k).map(e=>e.id),categories[k].label,'chart'));legend.append(b);b.dataset.category=k;
 });
 const W=740,H=298,margin={top:16,right:40,bottom:49,left:120};
 const svg=d3.select(chart).append('svg').attr('viewBox',`0 0 ${W} ${H}`).attr('role','group').attr('aria-label','შერჩეული მოვლენების რაოდენობა ისტორიული პერიოდებისა და კატეგორიების მიხედვით');
 const x=d3.scaleLinear().domain([0,d3.max(rows,r=>keys.reduce((a,k)=>a+r[k],0))]).nice().range([margin.left,W-margin.right]);
 const y=d3.scaleBand().domain(rows.map(r=>r.label)).range([margin.top,H-margin.bottom]).padding(0.30);
 const axis=svg.append('g').attr('transform',`translate(0,${H-margin.bottom})`).call(d3.axisBottom(x).ticks(7).tickFormat(d3.format('d')).tickSizeOuter(0));
 axis.select('.domain').remove();
 svg.append('g').attr('class','grid-lines').attr('transform',`translate(0,${H-margin.bottom})`).call(d3.axisBottom(x).ticks(7).tickSize(-(H-margin.bottom-margin.top)).tickFormat('')).select('.domain').remove();
 const labels=svg.append('g').attr('transform',`translate(${margin.left-12},0)`).call(d3.axisLeft(y).tickSize(0));labels.select('.domain').remove();labels.selectAll('text').attr('font-size',14);
 svg.append('text').attr('x',(margin.left+W-margin.right)/2).attr('y',H-10).attr('text-anchor','middle').attr('class','axis-label').text('მოვლენების რაოდენობა');
 const stack=d3.stack().keys(keys)(rows);
 let activeTooltip=document.querySelector('#chart-detail');
 const segments=svg.selectAll('.series').data(stack).enter().append('g').attr('class','series').attr('fill',d=>categories[d.key].color)
   .selectAll('rect').data(series=>series.map(d=>({...d,key:series.key})).filter(d=>d[1]>d[0])).enter().append('rect')
   .attr('class','chart-segment').attr('x',d=>x(d[0])).attr('y',d=>y(d.data.label))
   .attr('width',d=>x(d[1])-x(d[0])).attr('height',y.bandwidth()).attr('rx',3)
   .attr('tabindex',0).attr('role','button').attr('aria-label',d=>`${d.data.label}: ${categories[d.key].label}, ${d[1]-d[0]} მოვლენა`);
 function ids(d){return events.filter(e=>e.year>=d.data.start&&e.year<=d.data.end&&e.category===d.key).map(e=>e.id)}
 function pick(d){selectGroup(ids(d),d.data.label+' · '+categories[d.key].label,'chart')}
 function detail(d){activeTooltip.textContent=d.data.label+' · '+categories[d.key].label+' — '+ids(d).length+' მოვლენა. აირჩიე სანახავად.'}
 segments.on('click',pick).on('mouseenter',detail).on('focus',detail).on('keydown',function(d){if(d3.event.key==='Enter'||d3.event.key===' '){d3.event.preventDefault();pick(d)}});
 segments.append('title').text(d=>d.data.label+' — '+categories[d.key].label+': '+ids(d).length);
 svg.selectAll('.value').data(stack.flatMap(series=>series.map(d=>({...d,key:series.key})).filter(d=>d[1]>d[0]))).enter().append('text').attr('class','bar-value')
  .attr('x',d=>(x(d[0])+x(d[1]))/2).attr('y',d=>y(d.data.label)+y.bandwidth()/2+5).attr('text-anchor','middle').text(d=>d[1]-d[0]);
 subscribe(s=>{
   segments.classed('dim',d=>!!s.filterIds&&!ids(d).some(id=>s.filterIds.includes(id))).classed('chosen',d=>ids(d).includes(s.activeId));
   legend.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(!!s.filterIds&&s.filterIds.every(id=>eventById[id].category===b.dataset.category))));
   activeTooltip.textContent=s.filterIds?s.filterLabel+' — '+s.filterIds.length+' შესაბამისი მოვლენა.':'აირჩიე სვეტის ფერადი ნაწილი ან კატეგორია, რომ თაიმლაინზე შესაბამისი მოვლენები გამოიყოს.';
 });
}
