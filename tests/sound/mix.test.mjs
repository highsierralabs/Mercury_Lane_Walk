import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {bundle, pageFor} from '../../scripts/support.mjs';

test('R4 · touch entry, curb to kitchen to club, mute and resume', {timeout:30000}, async () => {
  const {context, page} = await pageFor('T04', {hasTouch:true, isMobile:true, viewport:{width:412,height:869}});
  try {
    await context.setOffline(true);
    await page.setContent('<button>Enter</button>');
    await page.addScriptTag({content:await bundle('src/sound/index.ts')});
    const files = Object.fromEntries(['rain','crowd','wok','traffic','club'].map(key =>
      [key, readFileSync('assets/sound/'+key+'.ogg').toString('base64')]));
    await page.evaluate(encoded => {
      // Tap real PCM at the output and at each input of its final gain stage.
      // Leave the path to the device connected throughout.
      const levels = {}, links = new Map();
      const connect = AudioNode.prototype.connect;
      const start = AudioBufferSourceNode.prototype.start;
      const info = window.info = {contexts:0, starts:0, seam:0};
      window.AudioContext = new Proxy(AudioContext, {construct(target,args) {
        info.contexts++;
        return window.ctx = new target(...args);
      }});
      function watch(node, key, output=0) {
        const meter = node.context.createAnalyser();
        meter.fftSize = 2048;
        connect.call(node, meter, output);
        levels[key] = meter;
      }
      AudioNode.prototype.connect = function(to,...args) {
        links.set(this,to);
        if (to === this.context.destination) watch(this,'out');
        return connect.call(this,to,...args);
      };
      AudioBufferSourceNode.prototype.start = function(...args) {
        info.starts++;
        const key = ({39:'rain',44:'crowd',24:'wok',31:'traffic',34:'club'})[Math.round(this.buffer.duration)];
        for (let ch=0; ch<this.buffer.numberOfChannels; ch++) {
          const s = this.buffer.getChannelData(ch);
          info.seam = Math.max(info.seam, Math.abs(s[0]-s.at(-1)));
        }
        let node = this;
        for (let i=0; i<links.size && links.get(links.get(node)) !== this.context.destination; i++) {
          node = links.get(node);
        }
        if (!node || links.get(links.get(node)) !== this.context.destination) throw Error('Missing mixer route');
        watch(node,key);
        if (key === 'wok') {
          const stereo = this.context.createChannelSplitter(2);
          connect.call(node,stereo);
          watch(stereo,'left',0);
          watch(stereo,'right',1);
        }
        return start.apply(this,args);
      };
      window.sample = () => Object.fromEntries(Object.entries(levels).map(([key,meter]) => {
        const data = new Float32Array(meter.fftSize);
        meter.getFloatTimeDomainData(data);
        return [key, Math.sqrt(data.reduce((sum,v) => sum+v*v,0)/data.length)];
      }));
      window.sound = Lane.createSound(Object.fromEntries(Object.entries(encoded).map(
        ([key,data]) => [key, Uint8Array.fromBase64(data)])));
      document.querySelector('button').onclick = () => {
        sound.setPaused(false);
        window.ready = sound.start();
      };
    }, files);
    assert.equal(await page.evaluate(() => info.contexts), 0, 'no audio context before entry');
    const enter = async () => {
      await page.locator('button').tap();
      await page.evaluate(() => ready);
    };
    await enter();
    const readings = await page.evaluate(async () => {
      const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
      async function at(x,y,yaw=0) {
        sound.update({x,y,z:1.65,yaw,pitch:0});
        sound.setMuted(false);
        await wait(420);
        // Combine six successive windows so one pan strike or kick cannot
        // stand in for the signal level across the whole stop.
        const signal = {};
        for (let i=0; i<6; i++) {
          await wait(45);
          for (const [key,rms] of Object.entries(sample())) signal[key] = (signal[key] ?? 0)+rms*rms/6;
        }
        for (const key in signal) signal[key] = Math.sqrt(signal[key]);
        sound.setMuted(true);
        await wait(180);
        return {...signal, muted:sample().out};
      }
      const curb = await at(0,-1.12);
      const kitchen = await at(-2.5,15);
      const turn = await at(-2.5,15,Math.PI);
      const club = await at(0,63);
      sound.setMuted(false);
      await wait(280);
      sound.setPaused(true);
      await wait(270);
      return {curb,kitchen,turn,club,paused:sample().out,state:ctx.state};
    });
    const {curb,kitchen,turn,club,paused,state} = readings;
    console.log('R4 PCM RMS', JSON.stringify(readings,(_,v) => typeof v==='number' ? +v.toFixed(6) : v));
    for (const scene of [curb,kitchen,turn,club]) {
      assert(scene.out>0.004 && scene.rain>0.001 && scene.crowd>0.001);
      assert.equal(scene.muted, 0);
    }
    assert(curb.traffic>0.005 && curb.traffic>3*kitchen.traffic);
    assert(kitchen.wok>0.005 && kitchen.wok>5*curb.wok);
    assert(kitchen.left>2*kitchen.right && turn.right>2*turn.left);
    assert(club.club>0.005 && club.club>5*kitchen.club);
    assert.equal(paused,0);
    assert.equal(state,'suspended');
    await enter();
    const resumed = await page.evaluate(async () => {
      await new Promise(resolve => setTimeout(resolve,300));
      const result = {...info,state:ctx.state,out:sample().out};
      sound.dispose();
      return result;
    });
    console.log('R4 resumed', resumed);
    assert.equal(resumed.contexts,1);
    assert.equal(resumed.starts,5);
    assert(resumed.seam<1e-6);
    assert(resumed.out>0.004 && resumed.state==='running');
  } finally {
    await context.close();
  }
});
