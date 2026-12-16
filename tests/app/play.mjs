import {pageFor} from '../../scripts/support.mjs';
import {PNG} from 'pngjs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

export const target=file=>/^https:\/\//.test(file)?file:pathToFileURL(resolve(file)).href;
export function difference(a,b) {
  let changed=0;
  assert.equal(a.data.length,b.data.length);
  for(let i=0;i<a.data.length;i+=16){
    const d=Math.abs(a.data[i]-b.data[i])+Math.abs(a.data[i+1]-b.data[i+1])+Math.abs(a.data[i+2]-b.data[i+2]);
    if(d>70)changed++;
  }
  return changed*16/a.data.length;
}
export function lit(image){
  const {data}=image;
  let bright=0;
  for(let i=0;i<data.length;i+=16)if(Math.max(data[i],data[i+1],data[i+2])>150)bright++;
  return bright*16/data.length;
}
// Drive real inputs on the bundled file. A controlled frame clock makes held
// keys reproducible. Probe camera uniforms and the output signal passively.
export function observeCamera(){
  const proto=WebGL2RenderingContext.prototype;
  const get=proto.getUniformLocation, upload=proto.uniformMatrix4fv;
  const views=new WeakSet();
  proto.getUniformLocation=function(program,name){
    const loc=get.apply(this,arguments);
    if(loc && name==='viewMatrix' && this.canvas.id==='street')views.add(loc);
    return loc;
  };
  proto.uniformMatrix4fv=function(loc,transpose,m){
    if(views.has(loc)){
      const pos=[0,4,8].map(i=>-(m[i]*m[12]+m[i+1]*m[13]+m[i+2]*m[14]));
      if(pos[2]>0)window.camera=[...pos,-m[2],-m[6],-m[10]];
    }
    return upload.apply(this,arguments);
  };
}
function instruments(){
  const native=window.requestAnimationFrame.bind(window);
  const next=new Map();
  let time=1000, id=0;
  window.requestAnimationFrame=fn=>{next.set(++id,fn);return id};
  window.cancelAnimationFrame=i=>next.delete(i);
  window.settle=()=>new Promise(done=>native(()=>native(()=>done())));
  window.step=ms=>{
    do {
      const interval=Math.min(ms,100);
      ms-=interval;time+=interval;
      const batch=Array.from(next.values());
      next.clear();
      for(const fn of batch)fn(time);
    }while(ms>.00001);
  };
  const connect=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(node){
    if(node===this.context.destination){
      const meter=this.context.createAnalyser();
      connect.call(this,meter);
      window.rms=()=>{
        const a=new Float32Array(meter.fftSize);
        meter.getFloatTimeDomainData(a);
        return Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length);
      };
    }
    return connect.apply(this,arguments);
  };
}

export async function play(file,width,height,fn,touch=false){
  const options={viewport:{width,height},isMobile:touch,hasTouch:touch,deviceScaleFactor:touch?2:1};
  const {page,context}=await pageFor('T06',options);
  const errors=[];
  try{
    const url=target(file);
    await context.setOffline(url.startsWith('file:'));
    page.on('pageerror',e=>errors.push(e.message));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,280))});
    page.setDefaultTimeout(9000);
    await page.addInitScript(observeCamera);
    await page.addInitScript(instruments);
    await page.goto(url,{timeout:90000});
    const action=name=>page.locator('[data-action="'+name+'"]');
    const press=async name=>{
      await action(name)[touch?'tap':'click']();
      if(touch)await page.evaluate(()=>window.settle());
    };
    const advance=ms=>page.evaluate(ms=>window.step(ms),ms);
    const pose=()=>page.evaluate(()=>window.camera);
    const mode=async name=>assert.equal(await page.locator('#app').getAttribute('data-mode'),name);
    const shot=async name=>PNG.sync.read(await page.screenshot({scale:'css',path:'.scratch/T06/'+width+'-'+name+'.png'}));
    const keys=async (key,sec)=>{
      await page.keyboard.down(key);
      await advance(sec*1000);
      await page.keyboard.up(key);
    };
    const level=async audible=>{
      await page.waitForFunction(expected=>window.rms && (expected?window.rms()>.002:window.rms()<.0001),audible,{polling:60,timeout:4500});
    };
    await action('enter').waitFor({timeout:30000});
    await mode('arrival');
    assert.equal(await page.evaluate(()=>typeof window.rms),'undefined');
    await advance(0);
    await fn({page,context,action,press,advance,pose,mode,shot,keys,level,width,height});
    assert.deepEqual(errors,[]);
  }finally{await context.close()}
}

export function closeTo(actual,expected,epsilon=.025){
  assert(actual?.length>=expected.length,'No camera observed');
  assert(expected.every((n,i)=>Math.abs(n-actual[i])<epsilon),JSON.stringify({actual,expected}));
}

export async function desktop({page,action,press,advance,pose,mode,shot,keys,level}){
  const title=await shot('title');
  assert(lit(title)>.065,'Gateway is missing');
  await advance(1450);
  assert(difference(title,await shot('traffic'))>.012,'Arrival view is frozen');
  await press('enter');await advance(0);await mode('walk');
  const entrance=await pose();
  closeTo(entrance,[0,-1.12,1.65,0,.998,.065]);
  assert(!await action('inspect').isVisible());
  const curb=await shot('curb');
  assert(difference(title,curb)>.33,'Camera did not enter');
  await level(true);
  await page.keyboard.press('m');await level(false);
  await page.keyboard.press('m');await level(true);
  const move=async (x,y)=>{
    const [a,b]=await pose();
    if(Math.abs(x-a)>.001)await keys(x>a?'d':'a',Math.abs(x-a)/2.1);
    if(Math.abs(y-b)>.001)await keys(y>b?'w':'s',Math.abs(y-b)/2.1);
    closeTo(await pose(),[x,y,1.65],.035);
  };
  const inspect=async (name,dir)=>{
    await keys(dir>0?'ArrowRight':'ArrowLeft',Math.PI/4);
    const at=await pose();
    await shot(name+'-shop');
    assert(await action('inspect').isVisible(),name+' prompt');
    await page.keyboard.press('e');await advance(0);await mode('inspect');
    assert.match(await page.locator('#piece').innerText(),new RegExp(name,'i'));
    const front=await shot(name);
    await page.mouse.move(370,325);
    await page.mouse.down();await page.mouse.move(611,355,{steps:5});await page.mouse.up();
    await advance(120);
    const change=difference(front,await shot(name+'-back'));
    assert(change>.012,name+' did not visibly turn '+change);
    await press('close');await advance(0);await mode('walk');
    closeTo(await pose(),at,.001);
    await keys(dir>0?'ArrowLeft':'ArrowRight',Math.PI/4);
  };
  await move(0,7);
  assert(difference(curb,await shot('lane'))>.32,'Walking view did not change');
  await move(2.5,7);await inspect('radio',1);
  await move(-1,7);await move(-1,14.5);
  await keys('ArrowLeft',.69);await shot('cook');await advance(1040);await shot('steam');await keys('ArrowRight',.69);
  await move(-1,23);await move(-2.5,23);await inspect('board',-1);
  await move(-1,23);await move(-1,32);await move(2.5,32);await inspect('VHS',1);
  await move(1.4,32);await move(1.4,44);await shot('projection');
  await move(1.4,54);const club=await shot('club');
  assert(difference(curb,club)>.35,'Club and street look alike');
  await move(1.4,55);await move(0,55);await keys('w',5);
  closeTo(await pose(),[0,63.35,1.65]);await shot('doors');
  await keys('ArrowRight',Math.PI/2);
  const back=async (x,y)=>{
    const [a,b]=await pose();
    if(Math.abs(a-x)>.001)await keys(x>a?'a':'d',Math.abs(a-x)/2.1);
    if(Math.abs(b-y)>.001)await keys('w',(b-y)/2.1);
    closeTo(await pose(),[x,y,1.65],.035);
  };
  await back(0,55);await back(1.4,55);await back(1.4,40);await shot('reverse');
  await back(1.4,32);await back(-1,32);await back(-1,7);await back(0,7);await shot('gate');
  await back(0,-1.12);
  // The entrance camera drifts. Here the camera is stationary and traffic
  // passes right across the view. Ignore small changes from rain and light.
  const still=await pose(),road=await shot('road');
  await advance(1460);
  closeTo(await pose(),still,.001);
  const traffic=difference(road,await shot('road-later'));
  console.log('Stationary crossing, changed fraction',traffic);
  assert(traffic>.06,'No substantial traffic across the stationary view');
  await page.keyboard.down('w');await advance(480);
  await page.evaluate(()=>window.dispatchEvent(new Event('blur')));
  await mode('pause');await advance(0);await level(false);
  const paused=await pose();await shot('pause');
  await press('resume');await advance(0);await advance(450);
  closeTo(await pose(),paused);await page.keyboard.up('w');await level(true);
  await page.keyboard.press('r');await advance(10);closeTo(await pose(),entrance);
  await page.mouse.move(310,390);await page.mouse.down();await page.mouse.move(470,260);await page.mouse.up();
  await advance(80);
  const turned=await pose();assert(turned[3]>.3&&turned[5]>.25,'Mouse look');
  await page.keyboard.press('Escape');await mode('pause');await press('reset');await advance(0);
  closeTo(await pose(),entrance);
  console.log('Desktop · three inspections, club, curb, interrupted input and sound OK');
}
