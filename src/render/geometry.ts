import * as T from 'three';
import type {SceneData,DecodedPart} from '../contracts';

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
          if(!actor.side)actor.side=Math.abs(dx)>.43?Math.sign(dx):(x>0?-1:1);
          const t=Math.max(0,Math.min(1,(1.9-Math.abs(dy))/1.42));
          const ease=t*t*(3-2*t);
          const push=actor.side*ease*Math.min(1.2,Math.max(0,.76-dx*actor.side));
          for(const j of actor.joints)rows[j+3]+=push;
        }
      }
      feet[i].set(rows[h+3],y);
    });
    cars.forEach((h,i)=>vehicles[i]?.set(rows[h+3],rows[h+7]));
    texture.needsUpdate=true;
  }
  set(0);
  return {texture,set,rows,feet,vehicles};
}

export function palette(data:SceneData){
  const surfaces=new Float32Array(data.surfaces.length*8);
  data.surfaces.forEach((s,i)=>{
    const wet=/City \| (basalt|tar|Thermoplastic|Highway amber)/i.test(s.name);
    surfaces.set([...s.rgb,s.emission,wet?-1:s.roughness,s.metallic,s.pixel,s.alpha],8*i);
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
    const flame=part.name.includes('Dancing flame tips');
    // Most vertices are used with just one material; a rare seam needs a duplicate.
    const lookup=new Int32Array(part.vertices).fill(-1);
    for(let k=0;k<ix.length;k++){
      const id=ids[(k/3)|0], src=ix[k]; let dst=lookup[src];
      if(dst<0||attr[2*dst]!==id){
        if(3*n>=pos.length){
          const p=new Float32Array(pos.length+3*Math.max(256,estimate>>3));
          const a=new Uint16Array(attr.length+2*Math.max(256,estimate>>3));
          p.set(pos);a.set(attr);pos=p;attr=a;
        }
        dst=lookup[src]=n++;
        for(let axis=0;axis<3;axis++)pos[3*dst+axis]=min[axis]+step[axis]*xyz[3*src+axis];
        attr[2*dst]=id+(flame?4096:0);attr[2*dst+1]=part.track+1;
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

export function geometry(data:SceneData,scene:T.Scene,solid:T.Material,glass:T.Material){
  type Bucket={parts:DecodedPart[];alpha:boolean;moving:boolean;floor:boolean;detail:boolean};
  const batches=new Map<string,Bucket>();
  const clear=data.surfaces.map(s=>s.alpha<.96);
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
