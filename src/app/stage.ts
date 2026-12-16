import { DirectionalLight, HemisphereLight, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import type { Exhibit, Item } from '../contracts';
import { createExhibit } from '../inspection';

export function createStage(canvas:HTMLCanvasElement, signal:AbortSignal) {
  const camera=new PerspectiveCamera(32,1,.1,10);
  camera.position.z=3.75;
  const scene=new Scene();
  let gl:WebGLRenderer|undefined;
  let piece:Exhibit|undefined;
  let frameAspect=1;
  let hand:{id:number;x:number;y:number}|undefined;

  function lamp(color:number, power:number, x:number,y:number,z:number) {
    const light=new DirectionalLight(color,power);
    light.position.set(x,y,z);
    scene.add(light);
  }
  scene.add(new HemisphereLight(0xfff6fa,0xc9c1ff,1.48));
  lamp(0xffe5bc,2.65,-3,5,5);
  lamp(0x61ffdc,3.25,3,2,-3);
  lamp(0xb28bff,1.65,4,-2,2);

  canvas.addEventListener('pointerdown',e=>{
    if(!piece || hand || e.button!==0) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId) } catch { return }
    hand={id:e.pointerId,x:e.clientX,y:e.clientY};
  },{signal});
  canvas.addEventListener('pointermove',e=>{
    if(hand?.id!==e.pointerId)return;
    piece?.rotate(e.clientX-hand.x,e.clientY-hand.y);
    hand.x=e.clientX;
    hand.y=e.clientY;
  },{signal});
  function release(){
    if(hand && canvas.hasPointerCapture(hand.id))canvas.releasePointerCapture(hand.id);
    hand=undefined;
  }
  for(const name of ['pointerup','pointercancel','lostpointercapture'] as const){
    canvas.addEventListener(name,e=>{if(e.pointerId===hand?.id) release()},{signal});
  }
  canvas.addEventListener('contextmenu',e=>e.preventDefault(),{signal});

  function resize(){
    release();
    if(!piece||!gl)return;
    const w=Math.max(1,canvas.clientWidth),h=Math.max(1,canvas.clientHeight);
    const ratio=Math.min(devicePixelRatio,1.75,1200/Math.max(w,h));
    gl.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
    camera.aspect=w/h;
    camera.fov=360/Math.PI*Math.atan(Math.tan(16*Math.PI/180)/Math.min(1,camera.aspect/frameAspect));
    camera.updateProjectionMatrix();
  }
  function close(){
    release();
    piece?.dispose();
    piece=undefined;
    if(gl)gl.setSize(1,1,false);
  }
  return {
    open(item:Item) {
      gl??=new WebGLRenderer({canvas,alpha:true,antialias:true});
      piece=createExhibit(item);
      // The tall receiver turns about its stem. In portrait it can use
      // more height without losing the antenna or the corners on a turn.
      frameAspect=item.id==='radio'?.68:1;
      scene.add(piece.object);
      resize();
    },
    draw(dt:number){
      piece?.tick(dt);
      gl?.render(scene,camera);
    },
    close, resize,
    dispose(){close();gl?.dispose()}
  };
}
