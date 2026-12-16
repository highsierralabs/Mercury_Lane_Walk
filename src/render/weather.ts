import * as T from 'three';
import {noise} from './light';

function random(seed:number){
  return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
}
export function atmosphere(scene:T.Scene,clock:{value:number},touch:boolean){
  const rand=random(417);
  const count=touch?5400:11900;
  const points=new Float32Array(6*count);
  for(let i=0;i<count;i++){
    const y=rand()*79-14, x=(rand()-.5)*(y<3?20:5.6);
    const z=rand()*14;
    points.set([x,y,z,x,y,z],i*6);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.BufferAttribute(points,3));
  const rain=new T.LineSegments(geo,new T.ShaderMaterial({
    uniforms:{time:clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float time;
      varying float strength;
      void main(){
        float end=mod(float(gl_VertexID),2.);
        float speed=fract(position.x*47.12+position.y*73.182);
        float fall=mod(position.z-time*(6.6+speed*2.9),14.);
        vec3 p=vec3(position.xy,fall+end*(.07+.091*speed));
        p.x-=p.z*.066;
        float dist=distance(cameraPosition,p);
        strength=(1.-end*.77)*smoothstep(.7,3.,dist)*(1.-smoothstep(9.,31.,dist))*(.04+.19*speed);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float strength;
      void main(){gl_FragColor=vec4(.44,.71,1.,strength);}`
  }));
  rain.frustumCulled=false;rain.renderOrder=10;scene.add(rain);

  const rings=new T.InstancedBufferGeometry(),circle=new T.RingGeometry(.925,1,16);
  rings.index=circle.index;rings.setAttribute('position',circle.getAttribute('position'));
  const drops=new Float32Array(4*188);
  for(let i=0;i<188;i++){
    const y=rand()*73-11;
    drops.set([(rand()-.5)*(y<0?13:5.35),y,rand(),rand()],4*i);
  }
  rings.instanceCount=drops.length/4;
  rings.setAttribute('drop',new T.InstancedBufferAttribute(drops,4));
  const ripples=new T.Mesh(rings,new T.ShaderMaterial({
    uniforms:{time:clock},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec4 drop;
      uniform float time;
      varying float opacity;
      void main(){
        float f=fract(drop.z+time*(.56+drop.w*.33));
        opacity=(1.-f)*(1.-f)*.4;
        vec3 p=vec3(drop.xy+position.xy*(.018+.182*sqrt(f)),drop.y<0.?-.108:.008);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`
      varying float opacity;
      void main(){gl_FragColor=vec4(.31,.61,.97,opacity);}`
  }));
  ripples.frustumCulled=false;scene.add(ripples);
  const steamPlates=[[-1,7],[-1,15],[-1,32],[-1,41],[-1,58],[1,15],[1,23],[1,50],[1,58]];
  const mist=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry(1,1);
  mist.index=quad.index;mist.setAttribute('position',quad.getAttribute('position'));
  const plumes=[];
  for(const [side,y] of steamPlates)for(let i=0;i<13;i++)plumes.push(side*(3.87+.25*(rand()-.5)),y+.35*(rand()-.5),rand(),rand());
  mist.instanceCount=plumes.length/4;mist.setAttribute('seed',new T.InstancedBufferAttribute(new Float32Array(plumes),4));
  const steam=new T.Mesh(mist,new T.ShaderMaterial({
    uniforms:{time:clock},depthWrite:false,transparent:true,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec4 seed;
      varying vec2 coord; varying float f;
      uniform float time;
      void main(){
        f=fract(time*(.4+seed.w*.14)+seed.z);
        vec3 p=vec3(seed.xy,1.13+f*.97);
        p.x+=f*sin(seed.y+time*1.54+f*4.)*.109;
        p.y+=f*cos(seed.x+time*1.23+f*4.)*.127;
        vec4 v=viewMatrix*vec4(p,1.);
        coord=position.xy;
        v.xy+=position.xy*vec2(.25+.46*f,.38+.5*f);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec2 coord;varying float f; uniform float time;
      ${noise}
      void main(){
        float alpha=(1.-smoothstep(.06,.5,length(coord)))*sin(f*3.14159);
        alpha*=field(coord*4.+vec2(f,-time*.64))*.11;
        gl_FragColor=vec4(1.,.84,.71,alpha);
      }`
  }));
  steam.frustumCulled=false;scene.add(steam);
  return ()=>{for(const o of [rain,ripples,steam]){o.geometry.dispose();o.material.dispose()}quad.dispose();circle.dispose()};
}
