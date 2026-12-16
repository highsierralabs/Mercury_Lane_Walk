import * as T from 'three';
import type {SceneData} from '../contracts';

/** Bin the authored area lights along the street. A bounded list per cell
 * lets us shade a counter at its own lamps without a 160-light material. */
export function lights(data:SceneData){
  const fixed=data.lights.filter(l=>!/Motor \d/.test(l.name));
  // Soft reflected light from the club frontage reaches faces in the line.
  if(fixed.some(l=>l.name==='City | Umbra | entry')){
    fixed.push({name:'Queue bounce',position:[0,59.6,2.15],rgb:[.94,.59,.85],energy:31,size:2.45});
  }
  const grid=new Float32Array(8*3*4*10*44*4);
  for(let layer=0;layer<4;layer++)for(let y=0;y<44;y++)for(let x=0;x<10;x++){
    const wx=x*2-9,wy=y*2-15,wz=[1.35,4.5,8.8,17][layer];
    const ranked=fixed.map(l=>{
      const [a,b,c]=l.position;
      const r=(wx-a)**2+(wy-b)**2+(wz-c)**2;
      return {l,score:Math.pow(l.energy,.7)/(r+2)};
    }).sort((a,b)=>b.score-a.score);
    let offset=((layer*44+y)*10+x)*96;
    for(const {l} of ranked.slice(0,8)){
      const factor=l.direction?.length?1:0;
      grid.set([...l.position,Math.max(.16,l.size*l.size*.32),...l.rgb,l.energy*.032,
        ...(l.direction??[0,0,0]),factor],offset);
      offset+=12;
    }
  }
  const t=new T.DataTexture(grid,240,176,T.RGBAFormat,T.FloatType);
  t.needsUpdate=true;
  return t;
}

/** Soft occlusion under customers and along the bases of the stalls. */
export function shadeMap(data:SceneData){
  const w=256,h=1024, pixels=new Uint8Array(w*h);
  for(let i=0;i<pixels.length;i++){
    const x=((i%w)+.5)*16/w-8,y=((i/w|0)+.5)*80/h-12;
    let shade=1;
    for(const d of data.obstacles){
      if(Math.abs(y-d.y)>1.8)continue;
      const r=(x-d.x)**2+(y-d.y)**2;
      shade*=1-.92*Math.exp(-r/(d.radius+.225)**2);
    }
    if(y>3)shade*=1-.8*Math.max(0,Math.min(1,(Math.abs(x)-2.38)*1.22));
    pixels[i]=Math.round(255*shade);
  }
  const t=new T.DataTexture(pixels,w,h,T.RedFormat);
  t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t;
}

export const vertex=`
attribute vec2 labels;
uniform sampler2D transforms, surfaces;
uniform float time;
varying vec3 world;
flat varying vec4 ink;
flat varying vec4 finish;
void main(){
  ivec2 id=ivec2(labels+0.5);
  vec4 p=vec4(position,1.);
  world=vec3(dot(texelFetch(transforms,ivec2(0,id.y),0),p),
             dot(texelFetch(transforms,ivec2(1,id.y),0),p),
             dot(texelFetch(transforms,ivec2(2,id.y),0),p));
  bool gate=id.x>=8192;
  if(gate)id.x-=8192;
  else if(id.x>=4096){
    id.x-=4096;
    world.z+=max(world.z-1.035,0.)*.29*sin(time*15.+world.x*27.+world.y*42.);
  }
  ink=texelFetch(surfaces,ivec2(0,id.x),0);
  if(gate)ink.a*=.54;
  finish=texelFetch(surfaces,ivec2(1,id.x),0);
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`;

export const noise=`
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float field(vec2 p){
 vec2 i=floor(p),u=fract(p);
 u=u*u*(3.-2.*u);
 return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
}
`;
export const fragment=`
varying vec3 world;
flat varying vec4 ink;
flat varying vec4 finish;
uniform sampler2D lamps, reflections, contact;
uniform vec2 resolution;
uniform vec2 feet[8],vehicles[8];
uniform float time;
uniform bool mirror;
${noise}
void main(){
  vec3 p=world;
  if(mirror && p.z<-.12)discard;
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec3 normal=cross(dx,dy);
  vec3 N=normal*inversesqrt(max(dot(normal,normal),1.e-20));
  vec3 ray=cameraPosition-p;
  float dist=length(ray);
  vec3 V=ray/max(dist,.001);
  float nv=max(0.,dot(N,V));
  float grain=finish.b;
  vec3 cell=floor(p/max(grain,.025));
  float pixel=hash(cell.xy+cell.z*vec2(17.,31.));
  vec3 base=ink.rgb;
  if(grain>.001)base*=mix(1.,.65+.61*pixel+.29*step(.96,pixel),1.-smoothstep(12.,32.,dist));
  bool wet=finish.r<-.5 && N.z>.6;
  float metal=finish.g, rough=wet?.17:clamp(finish.r,.1,.95);
  vec3 light=vec3(.097,.152,.265)*(.74+.45*N.z);
  light+=vec3(.14,.204,.28)*max(0.,dot(N,vec3(.31,-.43,.84)));
  vec3 shine=vec3(0.);
  int x=int(clamp(floor(p.x*.5+5.),0.,9.));
  int y=int(clamp(floor(p.y*.5+8.),0.,43.));
  y+=44*(p.z<3.?0:p.z<6.5?1:p.z<12.?2:3);
  vec3 gleam=vec3(0.);
  for(int i=0;i<8;i++){
    ivec2 slot=ivec2(24*x+3*i,y);
    vec4 loc=texelFetch(lamps,slot,0);
    vec4 lamp=texelFetch(lamps,slot+ivec2(1,0),0);
    vec4 axis=texelFetch(lamps,slot+ivec2(2,0),0);
    vec3 delta=loc.xyz-p;
    float r2=dot(delta,delta);
    vec3 L=delta*inversesqrt(max(.0001,r2));
    float directional=mix(1.,.205+.795*smoothstep(-.21,.86,dot(-L,axis.xyz)),axis.w);
    vec3 energy=lamp.rgb*lamp.w*directional/(r2+loc.w);
    float ndl=max(0.,dot(N,L));
    light+=energy*(.12+.88*ndl);
    vec3 H=normalize(V+L);
    float glint=pow(max(0.,dot(N,H)),mix(96.,9.,rough));
    shine+=energy*glint*(.11+metal*.62)*(1.-rough*.65);
    gleam+=energy;
  }
  float edge=pow(1.-clamp(nv,0.,1.),3.);
  vec3 color=base*light+shine+(.024+.12*metal)*edge*min(gleam+vec3(.09,.14,.25),vec3(2.8));
  // At arm's length the violet shutter fills the view. The stamped slots
  // follow its 110 mm slat spacing, with a brushed lip and a shaded recess.
  if(grain<0. && dist<1.8){
    float near=1.-smoothstep(.55,1.8,dist);
    float z=mod(p.z+.010,.110)-.055;
    float brushed=field(vec2(p.x*32.,(p.z+p.y)*510.));
    float value=(.79+.32*brushed)*(1.-.77*smoothstep(63.50,63.71,p.y));
    if(abs(N.y)>.85){
      float x=abs(mod(p.x+.018,.036)-.018);
      float slot=length(vec2(max(0.,x-.009),abs(z)-.008));
      value*=.14+.86*smoothstep(.0024,.0037,slot);
      value+=.39*(1.-smoothstep(0.,.0016,abs(slot-.004)));
      value+=.8*smoothstep(.026,.029,abs(z));
    }
    color*=mix(1.,value,near);
  }
  if(ink.w>.0){
    float pulse=p.y>61.?1.+.10*sin(time*10.):1.;
    color+=base*ink.w*pulse;
  }
  if(wet && !mirror){
    vec2 q=p.xy;
    float broad=field(q*1.52)+.35*field(q*4.7);
    float pool=smoothstep(.48,.84,broad);
    // Fade subpixel grit before it turns the receding neon into speckles.
    // Keep the broad puddle shapes and a softer ripple down the aisle.
    vec2 footprint=abs(dx.xy)+abs(dy.xy);
    float span=max(footprint.x,footprint.y);
    float ripple=1.-smoothstep(.017,.08,span);
    float fine=1.-smoothstep(.004,.026,span);
    float rip=mix(.5,field(q*vec2(10.,26.)+vec2(.1,-.19)*time),.3+.7*ripple);
    float grit=mix(.5,field(q*vec2(42.,88.)),fine);
    vec2 dither=vec2((field(q*19.21)-.5)*(.3+.7*ripple),.55*rip+.45*grit-.5);
    vec2 coord=gl_FragCoord.xy/resolution;
    coord.y=1.-coord.y;
    coord+=dither*vec2(.019,.12)*mix(1.,.28,pool);
    vec2 b=vec2(.0019,.016)*mix(1.,.14,pool);
    vec3 image=texture2D(reflections,coord).rgb*.36;
    image+=texture2D(reflections,coord+b).rgb*.2;
    image+=texture2D(reflections,coord-b).rgb*.2;
    image+=texture2D(reflections,coord+2.05*b).rgb*.12;
    image+=texture2D(reflections,coord-2.05*b).rgb*.12;
    float ao=texture2D(contact,vec2((q.x+8.)/16.,(q.y+12.)/80.)).r;
    color*=mix(.62,.35,pool)*(.68+.5*grit);
    color+=min(image,vec3(3.))*mix(.093,.39,pool)*(.55+.78*edge)*(.7+.45*rip);
    if(q.y>0.){
      for(int k=0;k<8;k++){
        vec2 off=(q-feet[k])*vec2(1.24,.91);
        ao*=1.-.81*exp(-dot(off,off)*4.22);
      }
    }else{
      for(int k=0;k<8;k++){
        vec2 off=q-vehicles[k];
        float signX=vehicles[k].y<-6.?1.:-1.;
        off.x*=signX;
        vec2 beam=vec2((off.x-3.24)*.61,off.y);
        vec2 tail=vec2((off.x+2.37)*1.35,off.y);
        color+=vec3(.21,.39,.54)*exp(-dot(beam,beam)*1.16)+vec3(.39,.006,.019)*exp(-dot(tail,tail)*1.54);
        ao*=1.-.8*(1.-smoothstep(.72,1.16,max(abs(off.x)*.48,abs(off.y))));
      }
    }
    color*=ao;
  }else if(!mirror && p.y>0. && p.z<.038 && N.z>.6 && ink.w==0.){
    // Carry the same soft contact shadow across the metal drain grates.
    color*=texture2D(contact,vec2((p.x+8.)/16.,(p.y+12.)/80.)).r;
  }
  float haze=1.-exp(-pow(dist*.021,1.55));
  vec3 fog=mix(vec3(.049,.068,.155),vec3(.016,.043,.096),smoothstep(2.,22.,world.z));
  color=mix(color,fog,haze*.92);
  gl_FragColor=vec4(color,finish.a);
}`;
