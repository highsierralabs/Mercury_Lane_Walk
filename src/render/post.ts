import * as T from 'three';

export function post(renderer:T.WebGLRenderer,touch:boolean){
  const hdr=renderer.extensions.has('EXT_color_buffer_float')||renderer.extensions.has('EXT_color_buffer_half_float');
  const target=(depthBuffer:boolean)=>new T.WebGLRenderTarget(1,1,{
    type:hdr?T.HalfFloatType:T.UnsignedByteType,depthBuffer,minFilter:T.LinearFilter,magFilter:T.LinearFilter
  });
  const ground=target(true),frame=target(true);
  if(!touch&&renderer.capabilities.maxSamples>=2)frame.samples=2;
  const glow=Array.from({length:touch?3:4},()=>target(false));
  const full=new T.PlaneGeometry(2,2);
  const camera=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const vertexShader='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const blur=new T.ShaderMaterial({vertexShader,depthWrite:false,depthTest:false,
    uniforms:{image:{value:frame.texture},stepUV:{value:new T.Vector2()},extract:{value:true}},
    fragmentShader:`
      varying vec2 v;
      uniform sampler2D image;
      uniform vec2 stepUV;
      uniform bool extract;
      vec3 sampleAt(vec2 p){
        vec3 c=texture2D(image,p).rgb;
        if(extract){
          float peak=max(c.r,max(c.g,c.b));
          c*=smoothstep(.35,1.17,peak);
        }
        return min(c,vec3(5.));
      }
      void main(){
        vec2 a=stepUV,b=vec2(stepUV.x,-stepUV.y);
        vec3 col=.25*sampleAt(v);
        col+=.125*(sampleAt(v+a)+sampleAt(v-a)+sampleAt(v+b)+sampleAt(v-b));
        col+=.0625*(sampleAt(v+vec2(2.*a.x,0.))+sampleAt(v-vec2(2.*a.x,0.))
             +sampleAt(v+vec2(0.,2.*a.y))+sampleAt(v-vec2(0.,2.*a.y)));
        gl_FragColor=vec4(col,1.);
      }`
  });
  const grade=new T.ShaderMaterial({vertexShader,depthWrite:false,depthTest:false,
    uniforms:{image:{value:frame.texture},a:{value:glow[0].texture},b:{value:glow[1].texture},
      c:{value:glow[2].texture},d:{value:glow.at(-1)!.texture}},
    fragmentShader:`
      varying vec2 v;
      uniform sampler2D image,a,b,c,d;
      void main(){
        vec3 raw=texture2D(image,v).rgb;
        vec3 bloom=texture2D(a,v).rgb*.16+texture2D(b,v).rgb*.21+
          texture2D(c,v).rgb*.23+texture2D(d,v).rgb*.29;
        vec3 x=raw+bloom*.93;
        vec2 wide=(v-.5)*vec2(1.,.9);
        x*=1.01-.72*dot(wide,wide);
        x=max(x-.004,vec3(0.));
        vec3 tone=x*(2.17*x+.18)/(x*(2.18*x+.87)+.18);
        tone=mix(vec3(dot(tone,vec3(.21,.71,.08))),tone,1.075);
        tone+=vec3(.0014,.0029,.007);
        gl_FragColor=vec4(pow(clamp(tone,0.,1.),vec3(.45455)),1.);
      }`
  });
  const screen=new T.Mesh(full,blur);screen.frustumCulled=false;
  function present(){
    screen.material=blur;let input=frame;
    for(const g of glow){
      blur.uniforms.image.value=input.texture;
      blur.uniforms.stepUV.value.set(1.18/input.width,1.18/input.height);
      blur.uniforms.extract.value=input===frame;
      renderer.setRenderTarget(g);renderer.render(screen,camera);input=g;
    }
    screen.material=grade;
    renderer.setRenderTarget(null);renderer.render(screen,camera);
  }
  function resize(w:number,h:number){
    const scale=touch?.32:.47;
    ground.setSize(Math.max(1,w*scale|0),Math.max(1,h*scale|0));
    frame.setSize(w,h);
    glow.forEach((g,i)=>g.setSize(Math.max(1,w>>(i+1)),Math.max(1,h>>(i+1))));
  }
  function dispose(){for(const o of [ground,frame,...glow,full,blur,grade])o.dispose()}
  return {ground,frame,present,resize,dispose};
}
