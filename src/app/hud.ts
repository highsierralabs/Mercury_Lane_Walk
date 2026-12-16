/// <reference path="./assets.d.ts" />
import css from './market.css';
import type { Item, Mode, Pose } from '../contracts';

const wave = '<path d="M3 10v4m4-8v12m5-15v18m5-14v10m4-8v6"/>';
const quiet = '<path d="M3 10v4m4-7v10m5-12v14m4-9 5 5m-5 0 5-5"/>';
const icon = (shape:string) => `<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shape}</svg>`;
const arrow = icon('<path d="M2 12h20m-8-8 8 8-8 8"/>');
const guide = `<div class="guide desktop">
  <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Move</span>
  <span>${icon('<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v3"/>')} Look</span>
  <span><kbd>E</kbd> Inspect</span><span><kbd>Esc</kbd> Pause</span>
</div><div class="mobile tips">Slide the pad to move <i>·</i> Swipe to look</div>`;

export function mount(root:HTMLElement, touch:boolean, stock:Item[]) {
  const sheet = document.createElement('style');
  sheet.textContent=css;
  document.head.append(sheet);
  root.classList.toggle('touch',touch);
  root.insertAdjacentHTML('beforeend',`
    <canvas id="street" aria-label="Mercury Lane night market"></canvas>
    <div id="controls"></div>
    <section id="arrival" class="layer" hidden>
      <h1 class="sr">Mercury Lane Night Market</h1>
      <div class="cta"><button class="primary" data-action="enter">Enter market ${arrow}</button></div>
      ${guide}
    </section>
    <section id="walk" class="layer" hidden>
      <span class="reticle" aria-hidden="true"></span>
      <button class="pill round" data-action="pause" aria-label="Pause" title="Pause">
        ${icon('<path stroke-width="4" stroke-linecap="butt" d="M8 4v16m8-16v16"/>')}
      </button>
      <button id="prompt" class="pill" data-action="inspect" hidden><kbd class="desktop">E</kbd><span></span></button>
      <div id="hint" class="pill" hidden></div>
      <div id="counter" hidden><span></span>${arrow}</div>
    </section>
    <section id="pause" class="layer dim" hidden>
      <div class="label">Mercury Lane</div><h2>Paused</h2>
      <button class="primary" data-action="resume">Resume ${arrow}</button>
      <button class="secondary" data-action="reset">${icon('<path d="M3 10a9 9 0 1 1 2.3 8M3 4v6h6"/>')} Return to entrance</button>
      ${guide}
      <p class="desktop shortcuts">Drag to look if the pointer is free <i>·</i> M for sound <i>·</i> R to reset</p>
      <p class="mobile shortcuts">Move close to a counter and tap Inspect.</p>
    </section>
    <section id="inspect" class="layer dim" aria-label="Inspect merchandise" hidden>
      <button class="pill round" data-action="close" aria-label="Close" title="Close">
        ${icon('<path d="M5 5l14 14M5 19 19 5"/>')}
      </button>
      <header><div class="label" id="shop"><span id="code"></span> <span id="stall"></span></div><h2 id="piece"></h2></header>
      <canvas id="object" aria-label="Drag to turn the item"></canvas>
      <footer><span id="detail"></span><div class="turn">${icon('<path d="M7 7c-8 2-8 8 0 10s20 0 15-6c-1-2-5-3-10-4m3-3-3 3 3 3"/>')} Drag to rotate</div></footer>
    </section>
    <button data-action="sound" class="pill" hidden></button>
    <section id="error" class="layer dim" role="alert" hidden>
      <div class="label">Mercury Lane</div><h2 id="failure-title"></h2>
      <p id="failure-detail"></p>
      <button data-action="retry" class="primary">Reload ${arrow}</button>
    </section>`);
  const byId = (id:string)=>document.getElementById(id)!;
  const button = (name:string)=>root.querySelector<HTMLButtonElement>(`[data-action="${name}"]`)!;
  const sound=button('sound'), prompt=button('inspect'), hint=byId('hint');
  const words=prompt.querySelector('span')!;
  const counter=byId('counter'), stockName=counter.querySelector('span')!;
  let last:Item|null=null;
  function suggest(item:Item|null, pose?:Pose) {
    if(last!==item) {
      last=item;
      prompt.hidden=!item;
      if(item) words.textContent='Inspect '+item.name;
    }
    // The centre aisle passes just out of reach. Point to the stock from the
    // edge of the view, leaving the actual action to the selection contract.
    if(pose && !item && pose.pitch>-.74 && pose.pitch<.34) {
      const sin=Math.sin(pose.yaw),cos=Math.cos(pose.yaw);
      for(const candidate of stock) {
        const dx=candidate.position[0]-pose.x,dy=candidate.position[1]-pose.y;
        const distance=Math.hypot(dx,dy);
        if(distance>6.3 || dx*sin+dy*cos<-.15*distance)continue;
        const side=dx*cos-dy*sin;
        const edge=Math.abs(side)<.38*distance?'ahead':side<0?'left':'right';
        if(counter.hidden || counter.dataset.edge!==edge || stockName.textContent!==candidate.name) {
          counter.dataset.edge=edge;
          stockName.textContent=candidate.name;
          counter.hidden=false;
        }
        return;
      }
    }
    if(!counter.hidden)counter.hidden=true;
  }
  function setSound(muted:boolean, failed=false){
    sound.disabled=failed;
    sound.setAttribute('aria-pressed',String(!muted&&!failed));
    sound.innerHTML=icon(muted||failed?quiet:wave)+(failed?'Sound unavailable':muted?'Sound off':'Sound on');
  }
  setSound(false);
  function show(mode:Mode) {
    byId('loading')?.remove();
    root.dataset.mode=mode;
    for (const target of ['arrival','walk','pause','inspect','error']) byId(target).hidden=mode!==target;
    sound.hidden=mode!=='arrival'&&mode!=='pause';
    if(mode!=='walk'){suggest(null);hint.hidden=true}
    if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  }
  function describe(item:Item) {
    byId('code').textContent=item.code;
    byId('stall').textContent=item.shop;
    byId('piece').textContent=item.name;
    byId('detail').textContent=item.detail;
  }
  function message(title:string,detail:string) {
    byId('failure-title').textContent=title;
    byId('failure-detail').textContent=detail;
  }
  return {button,setSound,suggest,describe,show,message,hint,host:byId('controls'),
    street:byId('street') as HTMLCanvasElement, object:byId('object') as HTMLCanvasElement};
}
