import assert from 'node:assert/strict';
import { pageFor } from '../../scripts/support.mjs';
import { target, difference, lit, observeCamera, closeTo } from './play.mjs';
import { PNG } from 'pngjs';

export async function compatibility(file){
  const {context,page}=await pageFor('T06');
  try {
    const errors=[];
    await context.setOffline(target(file).startsWith('file:'));
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(7000);
    await page.addInitScript(observeCamera);
    await page.addInitScript(()=>{
      // Fine primary pointer, with an auxiliary digitizer. Exercise the
      // AudioParam fallback separately from the standard mixer case.
      Object.defineProperty(navigator,'maxTouchPoints',{value:5});
      Object.defineProperty(AudioParam.prototype,'cancelAndHoldAtTime',{value:undefined});
      const connect=AudioNode.prototype.connect;
      AudioNode.prototype.connect=function(out){
        if(out===this.context.destination){
          const meter=this.context.createAnalyser();
          connect.call(this,meter);
          window.audible=()=>{
            const pcm=new Float32Array(meter.fftSize);
            meter.getFloatTimeDomainData(pcm);
            return pcm.some(n=>Math.abs(n)>.003);
          };
        }
        return connect.apply(this,arguments);
      };
    });
    await page.goto(target(file),{timeout:90000});
    const action=n=>page.locator('[data-action="'+n+'"]');
    await action('enter').waitFor({timeout:30000});
    const keys=await page.locator('#arrival .guide').isVisible();
    await action('enter').click();
    await page.keyboard.down('w');await page.waitForTimeout(950);await page.keyboard.up('w');
    await page.waitForFunction(()=>window.audible?.()||document.querySelector('[data-action=sound]').disabled);
    const sound=await page.evaluate(()=>!!window.audible?.());
    const before=PNG.sync.read(await page.screenshot({path:'.scratch/T06/before-loss.png'}));
    const pose=await page.evaluate(()=>window.camera);
    assert(pose[1]>-.9,'Camera should have left the curb');
    await page.evaluate(()=>{
      window.camera=undefined;
      window.loss=document.querySelector('#street').getContext('webgl2').getExtension('WEBGL_lose_context');
      loss.loseContext();
    });
    await action('retry').waitFor();
    const message=await page.locator('[role=alert]').innerText();
    console.log('Compatibility before restore',{keys,sound,message,errors});
    assert(keys,'Hybrid laptop should have desktop controls');
    assert(sound,'Silent without cancelAndHoldAtTime');
    assert.match(message,/interrupt/i);
    await page.evaluate(()=>loss.restoreContext());
    await action('resume').waitFor();
    await action('resume').click();
    await page.waitForFunction(()=>window.audible());
    await page.keyboard.press('m');
    await page.waitForFunction(()=>!window.audible());
    await page.waitForFunction(()=>window.camera);
    const restored=await page.evaluate(()=>window.camera);
    closeTo(restored,pose,.001);
    console.log('Submitted camera, before and after',pose,restored);
    const canvas=await page.screenshot({path:'.scratch/T06/restored.png'});
    const after=PNG.sync.read(canvas);
    assert(lit(after)>.05 && difference(before,after)<.45,'Walk did not return to the same scene');
    assert.deepEqual(errors,[]);
    console.log('Hybrid input, gain fallback and restored WebGL OK');
  } finally {await context.close()}
}
