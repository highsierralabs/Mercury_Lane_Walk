import {test} from 'node:test';
import assert from 'node:assert/strict';
import {bundle} from '../../scripts/support.mjs';
import {runInNewContext} from 'node:vm';
const api=runInNewContext(await bundle('src/contracts/packet.ts')+';Lane',{TextDecoder});
const meta=JSON.stringify({version:1,tracks:[],parts:[{vertices:3,faces:1,track:-1}],surfaces:[{}]});
const json=Buffer.from(meta.padEnd(Math.ceil(meta.length/4)*4));
const file=Buffer.alloc(8+json.length+18+8);
file.write('MLK1');file.writeUInt32LE(json.length,4);json.copy(file,8);
test('triangle packet and truncated payload',()=>{
  assert.equal(api.decodePacket(file).parts[0].indices.length,3);
  assert.throws(()=>api.decodePacket(file.subarray(0,-1)),/Truncated/);
});
