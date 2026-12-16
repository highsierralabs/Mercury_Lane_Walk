import * as T from 'three';
import type {CreateStreet,Pose} from '../contracts';
import {geometry,motion,palette} from './geometry';
import {lights,shadeMap,vertex,fragment} from './light';
import {atmosphere} from './weather';
import {post} from './post';

export const createStreet:CreateStreet=(canvas,data,touch)=>{
  const gl=new T.WebGLRenderer({canvas,alpha:false,powerPreference:'high-performance',antialias:false});
  let error='';
  gl.debug.onShaderError=(ctx,program,v,f)=>{
    error=ctx.getShaderInfoLog(v)||ctx.getShaderInfoLog(f)||ctx.getProgramInfoLog(program)||'Shader failed';
    console.error(error);
  };
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(69,1,.044,260);
  camera.up.set(0,0,1);
  scene.background=new T.Color(.009,.017,.048);
  const pass=post(gl,touch),transforms=motion(data);
  const time={value:0}, mirror={value:false},size=new T.Vector2();
  const reflections:{value:T.Texture|null}={value:null};
  const uniforms={feet:{value:transforms.feet},vehicles:{value:transforms.vehicles},lamps:{value:lights(data)},transforms:{value:transforms.texture},time,
    surfaces:{value:palette(data)},contact:{value:shadeMap(data)},mirror,resolution:{value:size},reflections};
  const material=(transparent:boolean)=>new T.ShaderMaterial({uniforms,vertexShader:vertex,
    fragmentShader:fragment,side:T.DoubleSide,transparent,depthWrite:!transparent,forceSinglePass:true});
  const solid=material(false),glass=material(true);
  const draws=geometry(data,scene,solid,glass);
  const weather=new T.Scene(),clearWeather=atmosphere(weather,time,touch);
  const target=new T.Vector3();
  function paint(p:Pose,reflected:boolean){
    const sign=reflected?-1:1;
    camera.position.set(p.x,p.y,sign*p.z);
    const c=Math.cos(p.pitch);
    target.set(p.x+c*Math.sin(p.yaw),p.y+c*Math.cos(p.yaw),sign*(p.z+Math.sin(p.pitch)));
    camera.lookAt(target);
    mirror.value=reflected;
    reflections.value=reflected?null:pass.ground.texture;
    draws.cull(camera.position,reflected,touch);
    gl.setRenderTarget(reflected?pass.ground:pass.frame);
    gl.render(scene,camera);
  }
  return {
    resize(w,h){
      w=Math.max(1,w);h=Math.max(1,h);
      const ratio=Math.min(window.devicePixelRatio||1,touch?1.4:1.65,
        Math.sqrt((touch?940000:2600000)/(w*h)));
      size.set(Math.max(1,Math.round(w*ratio)),Math.max(1,Math.round(h*ratio)));
      gl.setSize(size.x,size.y,false);pass.resize(size.x,size.y);
      camera.aspect=w/h;
      camera.fov=w/h<1?88:68;camera.updateProjectionMatrix();
    },
    draw(p,seconds){
      time.value=seconds;transforms.set(seconds,p);
      paint(p,true);paint(p,false);
      gl.autoClear=false;gl.render(weather,camera);gl.autoClear=true;
      pass.present();
      if(error)throw Error(error);
    },
    dispose(){
      draws.dispose();clearWeather();pass.dispose();solid.dispose();glass.dispose();
      for(const t of [uniforms.lamps.value,uniforms.surfaces.value,uniforms.contact.value,transforms.texture])t.dispose();
      gl.dispose();
    }
  };
};
