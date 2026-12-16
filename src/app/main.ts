import type { Mode, Pose, Street, Soundscape, Controller } from '../contracts';
import { loadMarket, loadSounds } from '../contracts/packet';
import { createStreet } from '../render';
import { createController } from '../movement';
import { createSound } from '../sound';
import { items, nearby } from '../inspection';
import { mount } from './hud';
import { createStage } from './stage';

const root=document.getElementById('app')!;
// A touchscreen can be secondary to a laptop's mouse or trackpad.
const touch=matchMedia('(pointer: coarse)').matches ||
  (navigator.maxTouchPoints>0&&!matchMedia('(pointer: fine)').matches);
const ui=mount(root,touch,items);
const events=new AbortController();
const {signal}=events;
const stage=createStage(ui.object,signal);
let mode:Mode='arrival', muted=false, unavailable=false, firstWalk=true;
let frame=0, last=0, seconds=3.45, hintUntil=0;
let street:Street, control:Controller, audio:Soundscape;
let dirty=true;
const interrupted=new Set<HTMLCanvasElement>();

function dispose() {
  if(signal.aborted)return;
  events.abort();
  cancelAnimationFrame(frame);
  control?.dispose();
  audio?.dispose();
  stage.dispose();
  street?.dispose();
}
function fail() {
  if(signal.aborted)return;
  mode='error';
  ui.message('Unable to open the market','Try reloading or open the full page in Chrome with hardware acceleration and WebGL 2 enabled.');
  ui.show(mode);
  ui.button('retry').onclick=()=>location.reload();
  dispose();
}
function arrival():Pose {
  const aspect=root.clientWidth/Math.max(1,root.clientHeight);
  const drift=.08*Math.sin(seconds*.28);
  if(aspect>=1)return {x:drift,y:-8.45,z:4.43,yaw:0,pitch:-.128};
  const distance=Math.max(8,4.62/Math.max(.36,aspect));
  return {x:drift,y:-distance,z:5.15,yaw:0,pitch:-.195};
}
function resize() {
  if(signal.aborted||interrupted.size)return;
  try {
    street.resize(root.clientWidth,root.clientHeight);
    stage.resize();
    dirty=true;
  } catch { fail() }
}
function setMode(next:Mode) {
  if(signal.aborted)return;
  if(mode==='inspect')stage.close();
  mode=next;
  ui.show(mode);
  control.setActive(mode==='walk',mode==='walk'&&!touch);
  audio.setPaused(mode==='pause');
  last=0;
  dirty=true;
}
function walk() {
  if(signal.aborted)return;
  setMode('walk');
  hintUntil=0;
  audio.update(control.pose);
  void audio.start().catch(()=>{
    unavailable=true;
    ui.setSound(muted,true);
    if(mode==='walk')hint('Sound unavailable',3);
  });
  if(firstWalk){
    firstWalk=false;
    hint(touch?'Step closer to tap Inspect':'Drag to look · Step closer to inspect',4);
  }
}
function hint(label:string,duration:number){
  ui.hint.textContent=label;
  hintUntil=seconds+duration;
}
function pause(){
  if(mode==='walk'||mode==='inspect')setMode('pause');
}
function reset(){
  control.reset();
  if(mode!=='walk')walk();
  hint('Back at the entrance',1.7);
}
function mute(){
  if(unavailable)return;
  muted=!muted;
  audio.setMuted(muted);
  ui.setSound(muted);
  if(mode==='walk')hint(muted?'Sound off':'Sound on',1.5);
}
function inspect(){
  if(mode!=='walk')return;
  const item=nearby(control.pose);
  if(!item)return;
  setMode('inspect');
  ui.describe(item);
  try {stage.open(item)} catch { fail() }
}

function tick(now:number) {
  if(signal.aborted||interrupted.size)return;
  const dt=last ? Math.max(0,Math.min(.1,(now-last)/1000)) : 0;
  last=now;
  try {
    if(mode==='walk'||mode==='arrival')seconds+=dt;
    if(mode==='walk'){
      control.step(dt);
      audio.update(control.pose);
      const item=nearby(control.pose);
      ui.suggest(item,control.pose);
      ui.hint.hidden=!!item || seconds>=hintUntil;
    }
    if(mode==='arrival'||mode==='walk'||dirty){
      street.draw(mode==='arrival'?arrival():control.pose,seconds);
      dirty=false;
    }
    if(mode==='inspect')stage.draw(dt);
    frame=requestAnimationFrame(tick);
  } catch {fail()}
}

function bindGraphics(canvas:HTMLCanvasElement) {
  // Three recreates its GPU state on restoration. Keep the pose and clock,
  // suspend input and sound, and wait for both canvases before repainting.
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();
    interrupted.add(canvas);
    cancelAnimationFrame(frame);
    pause();
    ui.message('Graphics interrupted','Waiting for your browser to restore graphics. If this continues, reload to return to the entrance.');
    ui.show('error');
  },{signal});
  canvas.addEventListener('webglcontextrestored',()=>{
    if(!interrupted.delete(canvas)||interrupted.size)return;
    ui.show(mode);
    resize();
    last=0;
    if(!signal.aborted)frame=requestAnimationFrame(tick);
  },{signal});
}

function bind() {
  ui.button('retry').onclick=()=>location.reload();
  for(const [name,action] of Object.entries({enter:walk,resume:walk,close:walk,reset,pause,sound:mute,inspect})){
    const button=ui.button(name);
    // A second finger or a preceding swipe can suppress a compatibility
    // click. Finish the tap on its own pointer, even with the pad held.
    let tap:{id:number;x:number;y:number}|undefined;
    button.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'&&!tap)tap={id:e.pointerId,x:e.clientX,y:e.clientY};
    },{signal});
    button.addEventListener('pointercancel',e=>{if(tap?.id===e.pointerId)tap=undefined},{signal});
    button.addEventListener('pointerup',e=>{
      if(tap?.id!==e.pointerId)return;
      const {x,y}=tap;
      tap=undefined;
      if(Math.hypot(e.clientX-x,e.clientY-y)<15&&button.contains(document.elementFromPoint(e.clientX,e.clientY)))action();
    },{signal});
    button.addEventListener('click',e=>{
      if(e.pointerType!=='touch'&&!(e as MouseEvent & {sourceCapabilities?:{firesTouchEvents:boolean}}).sourceCapabilities?.firesTouchEvents)action();
    },{signal});
  }
  ui.street.addEventListener('click',()=>{
    if(document.pointerLockElement===ui.street)inspect();
  },{signal});
  window.addEventListener('keydown',e=>{
    if(interrupted.size||e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.defaultPrevented)return;
    switch(e.code){
      case 'KeyM':mute(); break;
      case 'Enter':
        if(document.activeElement instanceof HTMLButtonElement)return;
        if(mode==='arrival'||mode==='pause')walk();else return;
        break;
      case 'KeyR':if(mode==='arrival')return;reset();break;
      case 'KeyE':if(mode==='inspect')walk();else inspect();break;
      case 'Escape':case 'KeyP':
        if(mode==='pause')walk();
        else if(mode==='inspect'&&e.code==='Escape')walk();
        else pause();
        break;
      default:return;
    }
    e.preventDefault();
  },{signal});
  document.addEventListener('pointerlockchange',()=>{
    if(document.pointerLockElement===ui.street&&ui.hint.textContent?.startsWith('Drag'))
      ui.hint.textContent='Move the mouse to look · Step closer to inspect';
  },{signal});
  window.addEventListener('blur',pause,{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()},{signal});
  window.addEventListener('resize',resize,{signal});
  window.addEventListener('pagehide',event=>{
    if(event.persisted)pause();
    else dispose();
  },{signal});
  for(const canvas of [ui.street,ui.object])bindGraphics(canvas);
}

async function start(){
  if(!window.WebGL2RenderingContext)throw Error('WebGL 2 unavailable');
  const data=await loadMarket();
  audio=createSound(loadSounds());
  control=createController({surface:ui.street,touchHost:ui.host,touch,obstacles:data.obstacles,onLockLost:pause});
  street=createStreet(ui.street,data,touch);
  bind();
  resize();
  if(signal.aborted)return;
  tick(performance.now());
  if(!signal.aborted)ui.show('arrival');
}
void start().catch(fail);
