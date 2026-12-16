import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import type {SceneData,DecodedPart,Surface} from '../contracts';

function table(data:Float32Array,width:number) {
  const t=new T.DataTexture(data,width,data.length/(width*4),T.RGBAFormat,T.FloatType);
  t.needsUpdate=true;
  return t;
}
export function motion(data:SceneData){
  const rows=new Float32Array(12*(1+data.tracks.length));
  rows[0]=rows[5]=rows[10]=1;
  const texture=table(rows,3);
  const people=Array.from({length:8},(_,i)=>{
    const tag='Commuter '+(i+1)+' / ';
    const joints=data.tracks.flatMap((t,k)=>t.name.includes(tag)?[12*(k+1)]:[]);
    return {joints,hip:12*(1+data.tracks.findIndex(t=>t.name.endsWith(tag+'hips'))),side:0};
  });
  const cars=data.tracks.flatMap((t,i)=>t.name.includes('coachwork')?[12*(i+1)]:[]);
  const feet=Array.from({length:8},()=>new T.Vector2(100,100));
  const vehicles=Array.from({length:8},()=>new T.Vector2(100,100));
  function set(time:number,eye?:{x:number;y:number}) {
    for(let i=0;i<data.tracks.length;i++){
      const track=data.tracks[i], frames=data.matrices[i];
      const phase=time/track.duration, frame=(phase-Math.floor(phase))*track.frames;
      const a=Math.floor(frame), b=(a+1)%track.frames, ia=a*12, ib=b*12, out=12*(i+1);
      const u=Math.abs(frames[ia+3]-frames[ib+3])>12 ? 0:frame-a;
      for(let j=0;j<12;j++) rows[out+j]=frames[ia+j]*(1-u)+frames[ib+j]*u;
    }
    // Offset every joint together so a passing commuter gives the camera room.
    // Keep the same passing side until clear, even if the visitor also turns.
    people.forEach((actor,i)=>{
      const h=actor.hip;
      if(!h)return;
      const x=rows[h+3],y=rows[h+7];
      if(eye){
        const dx=x-eye.x,dy=y-eye.y;
        const r=Math.hypot(dx,dy);
        if(r>=1.9)actor.side=0;
        else{
          if(!actor.side){
            // On the curved ends of the oval, looking at the present X
            // would pull a crossing pedestrian back across our sight line.
            const track=h/12-1,{duration,frames}=data.tracks[track];
            const ahead=Math.floor(((time+.95)%duration)*frames/duration);
            const next=data.matrices[track][ahead*12+3];
            const side=Math.abs(next-x)>.28 ? next-eye.x : dx;
            actor.side=Math.abs(side)>.14?Math.sign(side):(x>0?-1:1);
          }
          const t=Math.max(0,Math.min(1,(1.9-r)/1.23));
          const ease=t*t*(3-2*t);
          const push=actor.side*ease*Math.min(1.2,Math.max(0,.76-dx*actor.side));
          // If the player reverses across the passing line, keep the
          // camera out of the head. Apply the same correction to each joint.
          const offset=dx+push;
          const d=Math.hypot(offset,dy);
          const extra=d<.55 ? .55/Math.max(d,.00001)-1 : 0;
          for(const j of actor.joints){
            rows[j+3]+=push+(d<.00001?.55*actor.side:offset*extra);
            rows[j+7]+=dy*extra;
          }
        }
      }
      feet[i].set(rows[h+3],rows[h+7]);
    });
    cars.forEach((h,i)=>vehicles[i]?.set(rows[h+3],rows[h+7]));
    texture.needsUpdate=true;
  }
  set(0);
  return {texture,set,rows,feet,vehicles};
}

// The two faces of the entrance share a dark backplate. Leave the fine
// raster just visible behind the lettering when it shrinks on a phone.
function opacity(s:Surface){
  // Tiny water beads share a batch with the umbrella fabric. Let the fabric
  // write depth so distant rain doesn't shine through the underside.
  if(s.name==='Cast | beads')return 1;
  return s.name==='FX | petrol glass'?1:s.name==='FX | raster'?.24:s.alpha;
}
function gateFace(part:DecodedPart){
  return part.group==='FX | Mercury gate' && /^FX \| (?:[A-Z]|precinct|eyebrow|arrivals)(?:\.\d+)?$/.test(part.name);
}
export function palette(data:SceneData){
  const surfaces=new Float32Array(data.surfaces.length*8);
  data.surfaces.forEach((s,i)=>{
    const wet=/City \| (basalt|tar|Thermoplastic|Highway amber)/i.test(s.name);
    const grain=s.name==='City | Umbra | violet chrome'?-1:s.pixel;
    surfaces.set([...s.rgb,s.emission,wet?-1:s.roughness,s.metallic,grain,opacity(s)],8*i);
  });
  return table(surfaces,2);
}

/** One draw per spatial batch. Share positions except across material seams. */
function chunk(parts:DecodedPart[]){
  let corners=0,estimate=0;
  for(const part of parts){corners+=part.faces*3;estimate+=part.vertices}
  const indices=new Uint32Array(corners);
  let pos=new Float32Array(3*estimate),attr=new Uint16Array(2*estimate);
  let n=0,j=0;
  for(const part of parts){
    const {xyz,step,min,indices:ix,materials:ids}=part;
    const flag=part.name.includes('Dancing flame tips')?4096:gateFace(part)?8192:0;
    const canopy=part.name.endsWith(' / rain canopy');
    // Most vertices are used with just one material; a rare seam needs a duplicate.
    const lookup=new Int32Array(part.vertices).fill(-1);
    for(let k=0;k<ix.length;k++){
      const id=ids[(k/3)|0]+flag, src=ix[k]; let dst=lookup[src];
      if(dst<0||attr[2*dst]!==id){
        if(3*n>=pos.length){
          const p=new Float32Array(pos.length+3*Math.max(256,estimate>>3));
          const a=new Uint16Array(attr.length+2*Math.max(256,estimate>>3));
          p.set(pos);a.set(attr);pos=p;attr=a;
        }
        dst=lookup[src]=n++;
        for(let axis=0;axis<3;axis++)pos[3*dst+axis]=min[axis]+step[axis]*xyz[3*src+axis];
        // Extend only the clear shaft between the handle and canopy. The
        // grip stays in the hand while the lit rim clears a visitor's eyes.
        if(canopy && pos[3*dst+2]>.25)pos[3*dst+2]+=.15;
        attr[2*dst]=id;attr[2*dst+1]=part.track+1;
      }
      indices[j++]=dst;
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(pos.subarray(0,n*3),3));
  g.setAttribute('labels',new T.BufferAttribute(attr.subarray(0,n*2),2));
  g.setIndex(new T.BufferAttribute(indices,1));
  return g;
}

/** Small static details in the existing scene palette. */
function trim(data:SceneData){
  const parts:T.BufferGeometry[]=[];
  function paint(g:T.BufferGeometry,id:number){
    const labels=new Uint16Array(2*g.getAttribute('position').count);
    for(let i=0;i<labels.length;i+=2)labels[i]=id;
    g.setAttribute('labels',new T.BufferAttribute(labels,2));
    parts.push(g);
  }
  // A recessed rubber separator between the two shells above the Last
  // Rewind deck. Their raised spindle caps left a slit of daylight.
  const shelf=data.parts.find(p=>p.name==='Retail | E4 / rubber');
  if(shelf)paint(new T.BoxGeometry(.212,.39,.04).translate(3.742,29.842,1.682),shelf.materials[0]);

  // The drain looks passable from the club, but two customers are too
  // close together. A small double-sided stanchion marks that closed gap.
  const diner=data.obstacles.find(p=>p.name==='Cast | W7 takeout');
  const guest=data.obstacles.find(p=>p.name==='Cast | Umbra queue 3');
  if(diner && guest){
    const x=(diner.x+guest.x)/2,y=(diner.y+guest.y)/2;
    const turn=Math.atan2(guest.y-diner.y,guest.x-diner.x);
    const set=(name:string,g:T.BufferGeometry,z:number)=>{
      const id=data.surfaces.findIndex(s=>s.name==='City | '+name);
      if(id>=0)paint(g.rotateZ(turn).translate(x,y,z),id);
    };
    const drum=(r:number,h:number)=>new T.CylinderGeometry(r,r,h,20);
    set('iron',new T.CylinderGeometry(.109,.146,.076,16).rotateX(Math.PI/2),.038);
    set('silver',drum(.095,.033).rotateX(Math.PI/2),.084);
    set('steel',drum(.029,1.35).rotateX(Math.PI/2),.77);
    set('brass',drum(.043,.057).rotateX(Math.PI/2),1.384);
    set('Umbra | lilac',drum(.044,.014).rotateX(Math.PI/2),1.38);
    set('silver',drum(.124,.036),1.53);
    set('Umbra | onyx',drum(.119,.042),1.53);
    set('Umbra | beacon',drum(.108,.045),1.53);
    set('Umbra | onyx',drum(.095,.048),1.53);
    set('Umbra | lilac',new T.BoxGeometry(.14,.051,.025),1.53);
  }
  return parts.length?mergeGeometries(parts):null;
}

export function geometry(data:SceneData,scene:T.Scene,solid:T.Material,glass:T.Material){
  type Bucket={parts:DecodedPart[];alpha:boolean;moving:boolean;floor:boolean;detail:boolean};
  const batches=new Map<string,Bucket>();
  const clear=data.surfaces.map(s=>opacity(s)<.96);
  for(const part of data.parts){
    const {min,step}=part;
    const moving=part.track>=0;
    const alpha=part.materials.some(i=>clear[i]);
    const floor=/Slate walk|Water tables|Mains crossing/i.test(part.name);
    const near=/Food|Retail|Cast/.test(part.group);
    const [x,y,z]=min.map((v,i)=>v+step[i]*32767);
    const region=moving ? part.group : [Math.sign(x),Math.floor((y+1)/8),Math.floor(z/9)].join('/');
    const key=[region,+moving,+alpha,+floor,+near].join(':');
    let batch=batches.get(key);
    if(!batch){batch={parts:[],alpha,moving,floor,detail:near};batches.set(key,batch)}
    batch.parts.push(part);
  }
  const entries:{mesh:T.Mesh;bound:T.Sphere;floor:boolean;detail:boolean}[]=[];
  function fixed(g:T.BufferGeometry,detail:boolean){
    g.computeBoundingSphere();
    const mesh=new T.Mesh(g,solid);
    scene.add(mesh);
    entries.push({mesh,bound:g.boundingSphere!,floor:false,detail});
  }
  const accessories=trim(data);
  if(accessories)fixed(accessories,true);
  const inward=data.parts.filter(gateFace);
  if(inward.length){
    // Turn the actual entrance tubes around the gate's centre line for a
    // readable return face. The original front and the moth stay in place.
    fixed(chunk(inward).rotateZ(Math.PI).translate(0,2.4,0),false);
  }
  for(const {parts,moving,alpha,floor,detail} of batches.values()){
    const mesh=new T.Mesh(chunk(parts),alpha?glass:solid);
    mesh.name=parts[0].group;
    if(moving){
      const bounds=new T.Box3(),point=new T.Vector3();
      for(const p of parts){
        const m=data.matrices[p.track];
        for(let i=0;i<m.length;i+=12)bounds.expandByPoint(point.set(m[i+3],m[i+7],m[i+11]));
      }
      const sphere=bounds.getBoundingSphere(new T.Sphere());
      sphere.radius+=Math.max(2,...parts.map(p=>Math.hypot(...p.min.map((v,i)=>Math.max(Math.abs(v),Math.abs(v+p.step[i]*65535))))));
      mesh.geometry.boundingSphere=sphere;
    }else mesh.geometry.computeBoundingSphere();
    const bound=mesh.geometry.boundingSphere!;
    scene.add(mesh);
    entries.push({mesh,bound,detail,floor});
  }
  return {
    cull(eye:T.Vector3,reflect:boolean,touch:boolean){
      const limit=reflect?(touch?20:34):(touch?31:65);
      for(const {mesh,bound,floor,detail} of entries){
        mesh.visible=!(reflect&&floor)&&(!detail||bound.center.distanceTo(eye)-bound.radius<limit);
      }
    },
    dispose(){for(const {mesh} of entries)mesh.geometry.dispose()}
  };
}
