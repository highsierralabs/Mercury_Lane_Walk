import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';
import {gunzipSync} from 'node:zlib';
import {bundle} from '../../scripts/support.mjs';

const {decodePacket}=runInNewContext(await bundle('src/contracts/packet.ts')+';Lane',{TextDecoder});
const path=process.argv[2]??'assets/market/lane.gz';

test('released market meshes, placement and closed tracks survive MLK1 transport',()=>{
  const scene=decodePacket(gunzipSync(readFileSync(path)));
  const {parts,tracks,matrices,surfaces,obstacles,lights}=scene;
  const names=new Map(parts.map(p=>[p.name,p]));
  const near=(v,ref,epsilon=.0001)=>assert.ok(Math.abs(v-ref)<epsilon,v+' differs from '+ref);
  assert.equal(names.size,1952);
  assert.equal(parts.reduce((n,p)=>n+p.faces,0),1912892);
  assert.equal(surfaces.length,262);
  assert.equal(lights.length,162);
  assert.equal(surfaces.filter(s=>s.pixel>0).length,104);
  assert.equal(surfaces.filter(s=>s.alpha<1).length,10);
  for(const lamp of lights)if(lamp.direction)near(Math.hypot(...lamp.direction),1);
  for(const p of parts){
    assert.ok(p.indices.every(i=>i<p.vertices),p.name+' vertex index');
    assert.ok(p.materials.every(i=>i<surfaces.length),p.name+' surface index');
  }

  // Evaluated bounds in metres. The club mesh starts at the velvet barriers.
  const floor=names.get('City | Slate walk');
  near(floor.min[1],0);
  near(floor.min[1]+65535*floor.step[1],64);
  near(floor.min[2]+65535*floor.step[2],0);
  near(names.get('FX | M').min[2],4.729);
  near(names.get('City | Umbra | listening room').min[1],60.112);
  assert.equal(obstacles.filter(d=>d.name.startsWith('Cast | ')).length,35);
  assert.ok(obstacles.every(d=>d.radius>0&&!d.name.includes('Commuter')));
  const diner=obstacles.find(d=>d.name==='Cast | E2 diner 2');
  near(diner.x,2.73);
  near(diner.y,15);

  // Independent source observations at frames 1, 25 and 49, at 24 fps.
  function location(name,second,expected){
    const track=names.get(name).track;
    const at=12*Math.round(second*tracks[track].frames/tracks[track].duration);
    expected.forEach((v,k)=>near(matrices[track][at+k*4+3],v));
  }
  const ladle='Cast | W2 chef / ladle';
  location(ladle,0,[-3.78699,14.92172,1.15901]);
  location(ladle,1,[-4.01095,14.97365,1.18437]);
  location(ladle,2,[-3.82418,15.11971,1.35036]);
  location('Cast | W3 browser / head',2,[-2.9,24.51591,1.662]);
  location('City | Motor 02 | taxi | coachwork',1,[20.4375,-4,-.117]);

  assert.equal(tracks.filter(t=>t.wrapX===90).length,24);
  assert.equal(tracks.filter(t=>/^Cast \| Commuter \d+ \/ head$/.test(t.name)).length,8);
  for(const label of ['FX | wing hinge','FX | fast forward','FX | pulse','FX | midnight special']){
    const rows=matrices[tracks.findIndex(t=>t.name===label)];
    assert.ok(rows.some((x,j)=>Math.abs(x-rows[j%12])>.05),label);
  }
  tracks.forEach((t,i)=>{
    const rows=matrices[i];
    assert.ok(t.duration>0&&t.frames>1&&rows.every(Number.isFinite),t.name);
    if(!t.wrapX&&!t.name.startsWith('Cast | '))return;
    let wraps=0,low=Infinity,high=-Infinity;
    for(let j=0;j<rows.length;j+=12){
      const k=(j+12)%rows.length;
      const dx=rows[j+3]-rows[k+3],dy=rows[j+7]-rows[k+7],dz=rows[j+11]-rows[k+11];
      // Include the seam. The fastest shoe advances about 12 cm per sample.
      if(t.wrapX&&Math.abs(Math.abs(dx)-t.wrapX)<.15)wraps++;
      else assert.ok(Math.hypot(dx,dy,dz)<.15,t.name+' jumped at '+j/12);
      low=Math.min(low,rows[j+7]);
      high=Math.max(high,rows[j+7]);
    }
    assert.equal(wraps,t.wrapX?1:0,t.name);
    if(t.name.includes('Commuter'))assert.ok(high-low>54,t.name+' incomplete route');
  });
});
