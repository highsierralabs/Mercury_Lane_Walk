import { Box3, DirectionalLight, HemisphereLight, Mesh, MeshStandardMaterial, PlaneGeometry, PerspectiveCamera, Scene, WebGLRenderer } from 'three';
import { createExhibit, items, nearby } from '../../src/inspection';
import type { Exhibit, Pose } from '../../src/contracts';

const renderer = new WebGLRenderer({ antialias:true });
const scene = new Scene();
const camera = new PerspectiveCamera(32, 1, .1, 10);
camera.position.z = 3.75;
document.body.style.cssText = 'margin:0;background:#101027';
document.body.append(renderer.domElement);
renderer.setClearColor(0x101027);
scene.add(new HemisphereLight(0xfff6fa,0xc9c1ff,1.48));

function light(color: number, strength: number, x: number, y: number, z: number) {
  const lamp = new DirectionalLight(color,strength);
  lamp.position.set(x,y,z);
  scene.add(lamp);
}
light(0xffe5bc,2.65, -3,5,5);
light(0x61ffdc,3.25, 3,2,-3);
light(0xb28bff,1.65, 4,-2,2);

// Warm the renderer-owned DFG lookup used by every MeshStandardMaterial.
// Compare against an empty stage after this control mesh has been released.
export function baseline() {
  const control = new Mesh(new PlaneGeometry(),new MeshStandardMaterial());
  scene.add(control);
  renderer.render(scene,camera);
  control.removeFromParent();
  control.geometry.dispose();
  control.material.dispose();
  renderer.render(scene,camera);
  return { ...renderer.info.memory };
}

let current: Exhibit | undefined;
export function open(pose: Pose, size: number) {
  const item = nearby(pose);
  if (!item) return null;
  current = createExhibit(item);
  scene.add(current.object);
  renderer.setSize(size,size);
  current.tick(.1);
  renderer.render(scene,camera);
  const gl = renderer.getContext();
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const bounds = new Box3().setFromObject(current.object,true);
  return { id:item.id, bounds:[...bounds.min.toArray(),...bounds.max.toArray()],
    gpu:info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : 'unavailable',
    triangles:renderer.info.render.triangles, calls:renderer.info.render.calls };
}

export function turn(dx: number, dy: number) {
  current!.rotate(dx,dy);
  current!.tick(.1);
  renderer.render(scene,camera);
}

export function close() {
  current!.dispose();
  current = undefined;
  renderer.render(scene,camera);
  return { ...renderer.info.memory };
}

export function end() { renderer.dispose(); }
export { items, nearby };
