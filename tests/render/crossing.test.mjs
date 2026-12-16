import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
import {bundle} from '../../scripts/support.mjs';

test('a turning commuter clears a visitor walking in from the curb',async()=>{
  const lib=async path=>runInNewContext(await bundle(path)+';Lane',{TextDecoder,console});
  const {decodePacket}=await lib('src/contracts/packet.ts');
  const {motion}=await lib('src/render/geometry.ts');
  const data=decodePacket(gunzipSync(readFileSync('assets/market/lane.gz')));
  const live=motion(data);
  let closest=Infinity;
  for(const enter of [3.45,3.7,4.08,4.35,4.7]){
    for(let frame=-30;frame<150;frame++){
      const eye={x:0,y:-1.12+Math.max(0,Math.min(frame,58))*.035};
      live.set(enter+frame/60,eye);
      for(const p of live.feet)closest=Math.min(closest,Math.hypot(p.x-eye.x,p.y-eye.y));
    }
  }
  assert(closest>.46,'Commuter approached within '+closest+' m of the camera');
  live.texture.dispose();
});
