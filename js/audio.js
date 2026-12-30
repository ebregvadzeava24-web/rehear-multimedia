// Demonstration effects, not clinical simulations. No autoplay.
const modes=[
 {id:'original',label:'ორიგინალი',description:'გარემოს უცვლელი ჩანაწერი.'},
 {id:'loss',label:'სმენის დაქვეითება',description:'მაღალი სიხშირეების შემცირების მაგალითი.'},
 {id:'aid',label:'სმენის აპარატი',description:'სიხშირეების დამუშავებისა და კომპრესიის მხოლოდ საილუსტრაციო მაგალითი.'},
 {id:'implant',label:'კოხლეარული იმპლანტი',description:'შეზღუდული სიხშირული დიაპაზონის ელექტრონული ეფექტი; არ ასახავს იმპლანტის რეალურ აღქმას.'},
 {id:'tinnitus',label:'ტინიტუსი',description:'ფონზე ძალიან სუსტი სინუსოიდური ტონი; ტინიტუსი ინდივიდუალურად განსხვავდება.'}
];
export function initAudio(){
 const modeArea=document.querySelector('#audio-modes'),playButton=document.querySelector('#audio-play'),stopButton=document.querySelector('#audio-stop'),volume=document.querySelector('#audio-volume'),status=document.querySelector('#audio-status'),wave=document.querySelector('#audio-wave');
 const element=new Audio(new URL('../assets/ambience.mp3',import.meta.url));element.preload='none';
 let ctx,source,filter1,filter2,compressor,master,tone,toneGain,selected='original';
 let playing=false;
 for(let i=0;i<53;i++){const s=document.createElement('span');let h=11+Math.abs(Math.sin(i*1.73)*Math.cos(i*.26))*51;s.style.setProperty('--height',h+'px');s.style.setProperty('--delay',-(i%13)*.07+'s');wave.append(s)}
 function setup(){
   const AudioContext=window.AudioContext||window.webkitAudioContext;
   if(!AudioContext)throw Error('Web Audio unavailable');
   ctx=new AudioContext();source=ctx.createMediaElementSource(element);filter1=ctx.createBiquadFilter();filter2=ctx.createBiquadFilter();compressor=ctx.createDynamicsCompressor();master=ctx.createGain();
   tone=ctx.createOscillator();tone.type='sine';tone.frequency.value=2600;toneGain=ctx.createGain();toneGain.gain.value=0;
   // Attenuation only at output. The quiet oscillator is routed through the master.
   source.connect(filter1).connect(filter2).connect(compressor).connect(master).connect(ctx.destination);
   tone.connect(toneGain).connect(master);tone.start();master.gain.value=Number(volume.value);
 }
 function apply(){
   if(!ctx)return;
   filter1.type='allpass';filter1.frequency.value=10;
   filter2.type='allpass';filter2.frequency.value=10;
   compressor.threshold.value=0;compressor.ratio.value=1;compressor.knee.value=0;
   if(selected==='loss'){filter1.type='lowpass';filter1.frequency.value=700;filter1.Q.value=.55}
   if(selected==='aid'){filter1.type='highpass';filter1.frequency.value=180;filter2.type='highshelf';filter2.frequency.value=1500;filter2.gain.value=3;compressor.threshold.value=-24;compressor.ratio.value=3}
   if(selected==='implant'){filter1.type='highpass';filter1.frequency.value=650;filter2.type='lowpass';filter2.frequency.value=2250;filter2.Q.value=.8;compressor.threshold.value=-23;compressor.ratio.value=4}
   toneGain.gain.setTargetAtTime(selected==='tinnitus'&&playing?.008:0,ctx.currentTime,.02);
 }
 function sync(){
  wave.classList.toggle('playing',playing);playButton.textContent=playing?'პაუზა':'მოსმენა';
  status.textContent=modes.find(m=>m.id===selected).description+(playing?' · მიმდინარეობს მოსმენა':'');
  modeArea.querySelectorAll('button').forEach(b=>{const active=b.dataset.id===selected;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
  apply();
 }
 modes.forEach(m=>{const b=document.createElement('button');b.type='button';b.dataset.id=m.id;b.className='audio-mode';b.textContent=m.label;b.addEventListener('click',()=>{selected=m.id;sync()});modeArea.append(b)});
 async function play(){
   try{
    if(playing){element.pause();playing=false;sync();return}
    if(!ctx){setup();apply()}
    await ctx.resume();await element.play();playing=true;sync();
   }catch(e){playing=false;sync();status.textContent='აუდიო ვერ ჩაირთო. შეამოწმე, რომ პროექტი სერვერით არის გაშვებული.'}
 }
 function stop(){element.pause();element.currentTime=0;playing=false;sync()}
 playButton.addEventListener('click',play);stopButton.addEventListener('click',stop);
 volume.addEventListener('input',()=>{if(master)master.gain.setTargetAtTime(Number(volume.value),ctx.currentTime,.03)});
 element.addEventListener('ended',()=>{playing=false;sync()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)stop()});
 sync();
}
