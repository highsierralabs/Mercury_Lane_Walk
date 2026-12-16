import assert from 'node:assert/strict';
import {play,closeTo,difference,lit,target} from './play.mjs';
import {pageFor} from '../../scripts/support.mjs';

async function touch({page,context,press,action,mode,advance,pose,shot,width,height,level}){
  const cdp=await context.newCDPSession(page);
  const send=async(type,...touchPoints)=>{
    await cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
    await page.evaluate(()=>window.settle());
  };
  const initial=await shot('entry');
  assert(lit(initial)>.055,'Dark entrance');
  await press('sound');await press('enter');await advance(0);
  await mode('walk');await level(false);
  const start=await pose();closeTo(start,[0,-1.12,1.65]);
  await shot('walk');
  const pad=page.locator('[data-control=move]');
  const box=await pad.boundingBox();
  assert(box.x>=0&&box.y+box.height<height&&box.width>90);
  const move=(dx,dy)=>({x:Math.round(box.x+box.width/2)+dx,y:Math.round(box.y+box.height/2)+dy,id:1});
  const look=(dx,dy=0)=>({x:Math.round(width*.64)+dx,y:Math.round(height*.46)+dy,id:2});
  await send('touchStart',move(0,0),look(0));
  await send('touchMove',move(0,-56),look(59,-51));
  await advance(850);
  const turn=await pose();
  assert(turn[1]>.15&&turn[3]>.17&&turn[5]>.18,'Two-finger travel and look');
  const walked=await shot('turn');
  assert(difference(initial,walked)>.3);
  await send('touchCancel');await advance(650);closeTo(await pose(),turn);
  await press('pause');await mode('pause');await shot('pause');
  await press('sound');await press('reset');await advance(0);await level(true);
  closeTo(await pose(),start);
  // Approach Shortwave from the lane and turn toward it.
  const drag=async(dx,dy,ms)=>{
    await send('touchStart',move(dx,dy));await advance(ms);await send('touchEnd');
  };
  await drag(0,-56,3700);await drag(56,0,780);
  await send('touchStart',look(-65));await send('touchMove',look(72));await send('touchEnd');
  await advance(50);
  const at=await pose();assert(at[0]>.95&&at[1]>5.8,'Reached counter');
  assert(await action('inspect').isVisible(),'Missing phone prompt');
  const prompt=await action('inspect').boundingBox();
  assert(prompt.x>=box.x+box.width||prompt.y+prompt.height<box.y,'Prompt overlaps pad');
  await shot('prompt');
  await press('inspect');await advance(0);await mode('inspect');
  assert.match(await page.locator('#piece').innerText(),/radio/i);
  const front=await shot('radio');
  const middle={x:Math.floor(width/2),y:Math.floor(height/2),id:3};
  await send('touchStart',middle);await send('touchMove',{...middle,x:middle.x+118});
  await send('touchCancel');await advance(100);
  assert(difference(front,await shot('rotated'))>.009,'Touch turn missing');
  await press('close');await advance(0);closeTo(await pose(),at,.001);
  await drag(-56,0,420);
  assert((await pose())[0]<at[0]-.12,'Pad did not resume');
  await press('pause');await press('resume');await advance(0);await mode('walk');
  console.log('Touch OK',width,height,'turn',turn.map(n=>n.toFixed(2)));
}
async function failure(file){
  const {page,context}=await pageFor('T06',{args:['--disable-3d-apis']});
  try{
    await context.setOffline(target(file).startsWith('file:'));
    await page.goto(target(file),{timeout:90000});
    await page.locator('[data-action=retry]').waitFor({timeout:12500});
    assert.match(await page.locator('[role=alert]').innerText(),/WebGL 2/);
    await page.screenshot({path:'.scratch/T06/failure.png'});
    console.log('Graphics guidance OK');
  }finally{await context.close()}
}
export async function devices(file){
  for(const [width,height] of [[412,850],[1180,820],[915,412]])await play(file,width,height,touch,true);
  await failure(file);
}
