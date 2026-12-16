import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { PNG } from 'pngjs';
import { bundle, pageFor } from '../../scripts/support.mjs';

test('R5 · select, turn and reopen each counter model in isolation', { timeout: 90000 }, async () => {
  const {context,page} = await pageFor('T05',{viewport:{width:800,height:800}});
  try {
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if(m.type()==='error') errors.push(m.text()); });
    await context.setOffline(true);
    await page.addScriptTag({ content: await bundle('tests/inspection/stage.ts') });
    assert.deepEqual(errors,[]);
    const canvas = page.locator('canvas');
    const baseline = await page.evaluate(()=>Lane.baseline());
    console.log('Empty, warmed stage', baseline);
    const positions = [['radio',.9,7],['board',-1.1,23],['tape',1.35,32]];
    for (const [id,x,y] of positions) {
      const pose = {x,y,z:1.65,yaw:Math.sign(x)*.32,pitch:0};
      const [away,distant] = await page.evaluate(p => [
        Lane.nearby({...p,yaw:-p.yaw}),Lane.nearby({...p,y:-1.12})],pose);
      assert.equal(away,null);
      assert.equal(distant,null);
      await page.setViewportSize({width:800,height:800});
      const view = await page.evaluate(p=>Lane.open(p,800),pose);
      assert.equal(view?.id,id);
      assert(view.bounds.every(n=>Math.abs(n)<=1));
      console.log(id,view.gpu,view.triangles,'triangles',view.calls,'calls');
      const front = PNG.sync.read(await canvas.screenshot({path:'.scratch/T05/'+id+'-front.png'}));
      await page.evaluate(()=>Lane.turn(242,-4));
      const back = PNG.sync.read(await canvas.screenshot({path:'.scratch/T05/'+id+'-back.png'}));
      let changed = 0;
      for (let j=0; j<front.data.length; j+=4) {
        const delta = [0,1,2].reduce((sum,c)=>sum+Math.abs(front.data[j+c]-back.data[j+c]),0);
        if (delta>60) changed++;
      }
      assert(changed > front.width*front.height*.035, id+' does not visibly turn');
      assert.deepEqual(await page.evaluate(()=>Lane.close()),baseline);
      await page.setViewportSize({width:340,height:720});
      assert.equal((await page.evaluate(p=>Lane.open(p,340),pose)).id,id);
      await canvas.screenshot({path:'.scratch/T05/'+id+'-narrow.png'});
      if (id==='tape') {
        await page.evaluate(()=>Lane.turn(23,-123));
        await canvas.screenshot({path:'.scratch/T05/tape-spine.png'});
      } else {
        await page.evaluate(()=>Lane.turn(-56,96));
      }
      assert.deepEqual(await page.evaluate(()=>Lane.close()),baseline);
    }
    await page.evaluate(()=>Lane.end());
    assert.deepEqual(errors,[]);
  } finally {
    await context.close();
  }
});
