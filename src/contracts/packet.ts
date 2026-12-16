import type {Market, SceneData, SoundFiles, SoundKey} from './index';

export function decodePacket(bytes:Uint8Array):SceneData {
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  if(bytes.length<8 || v.getUint32(0,true)!==0x314b4c4d) throw Error('Missing MLK1 header');
  let cursor=8+v.getUint32(4,true);
  if(cursor>bytes.length || cursor%4) throw Error('Invalid market directory size');
  const meta:Market=JSON.parse(new TextDecoder().decode(bytes.subarray(8,cursor)));
  if(meta.version!==1 || !meta.surfaces?.length || !meta.parts?.length || !Array.isArray(meta.tracks)) throw Error('Unsupported market packet');
  const take=(n:number,fp=false)=>{
    const at=cursor; cursor+=n*(fp?4:2);
    if(!Number.isSafeInteger(n)||n<0||cursor>bytes.length) throw Error('Truncated market data');
    return bytes.byteOffset+at;
  };
  const matrices=meta.tracks.map(t=>new Float32Array(bytes.buffer,take(12*t.frames,true),12*t.frames));
  const parts=meta.parts.map(p=>{
    if(p.track < -1 || p.track>=matrices.length) throw Error('Unknown motion track');
    const xyz=new Uint16Array(bytes.buffer,take(p.vertices*3),p.vertices*3);
    const indices=new Uint16Array(bytes.buffer,take(p.faces*3),p.faces*3);
    const materials=new Uint16Array(bytes.buffer,take(p.faces),p.faces);
    return {...p,xyz,indices,materials};
  });
  if(cursor!==bytes.length) throw Error('Unexpected market bytes');
  return {...meta,parts,matrices};
}

function inline(id:string):Uint8Array {
  const tag=document.getElementById(id);
  if(!tag) throw Error('Missing asset '+id);
  const s=tag.textContent??'';
  const bytes=new Uint8Array(s.length/4*3);
  let pos=0;
  for(let i=0;i<s.length;i+=65536){
    const chunk=atob(s.slice(i,i+65536));
    for(let j=0;j<chunk.length;j++) bytes[pos++]=chunk.charCodeAt(j);
  }
  tag.remove();
  return bytes.subarray(0,pos);
}

export async function loadMarket():Promise<SceneData>{
  const packed=inline('lane-market');
  const stream=new Blob([packed as Uint8Array<ArrayBuffer>]).stream().pipeThrough(new DecompressionStream('gzip'));
  return decodePacket(new Uint8Array(await new Response(stream).arrayBuffer()));
}
export function loadSounds():SoundFiles {
  const files={} as SoundFiles;
  for(const k of ['rain','crowd','traffic','wok','club'] as SoundKey[])files[k]=inline('lane-'+k);
  return files;
}
