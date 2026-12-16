import {
  Box3, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CylinderGeometry,
  Euler, Group, Quaternion, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, TorusGeometry, Vector3
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Angles = [number, number, number];
type Finish = 'shell' | 'metal' | 'matte' | 'enamel';
const finishes = {
  shell:  { roughness: .42, metalness: .16 },
  metal:  { roughness: .32, metalness: .60 },
  matte:  { roughness: .68, metalness: .04 },
  enamel: { roughness: .26, metalness: .20 }
};

export const tau = Math.PI * 2;
export const dark = 0x090e19, iron = 0x182339, steel = 0x647184, bone = 0xeddfbf,
  alloy = 0xb9c0bd, brass = 0xe1a34b, rubber = 0x242534;

/** Printed artwork uses top-left coordinates, in the same units as the part. */
export class Ink {
  constructor(readonly pen: CanvasRenderingContext2D) {}

  rect(color: string | CanvasGradient, x: number, y: number, w: number, h: number) {
    this.pen.fillStyle = color;
    this.pen.fillRect(x, y, w, h);
  }

  dot(color: string, x: number, y: number, r: number) {
    const p = this.pen;
    p.beginPath();
    p.arc(x, y, r, 0, tau);
    p.fillStyle = color;
    p.fill();
  }

  text(color: string, text: string, x: number, y: number, size: number, maxWidth: number,
       font = '900', align: CanvasTextAlign = 'center') {
    const p = this.pen;
    p.fillStyle = color;
    p.font = `${font} ${size}px Arial, sans-serif`;
    p.textAlign = align;
    p.textBaseline = 'middle';
    p.fillText(text, x, y, maxWidth);
  }

  bars(x: number, y: number, width: number, height: number) {
    // A decorative stock tag. This does not encode any data.
    for (let n = 0; n < 61; n += 2 + (n % 5 === 0 ? 2 : 1)) {
      this.rect('#1e2131', x + width*n/62, y, width*(1 + (n%3 ? 0 : 1))/62, height);
    }
  }

  grain(width: number, height: number, count: number) {
    let seed = 721;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (let i = 0; i < count; i++) {
      this.rect(i%2 ? '#170c2220' : '#fff0d41c', random()*width, random()*height,
        .12 + random()*.58, .12 + random()*.4);
    }
  }
}

interface PrintOptions { rotation?: Angles; density?: number; light?: number; glass?: boolean; lettering?: boolean }

/**
 * Build both faces in their own left-to-right working coordinates. Each finish
 * shares a single draw call, even on a board with hundreds of pins and pads.
 */
export class Workbench {
  private readonly batches = new Map<Finish, BufferGeometry[]>();
  private readonly body = new Group();
  private readonly parts: Mesh<BufferGeometry, MeshStandardMaterial>[] = [];
  private back = false;

  turnOver() { this.back = true; }

  shape(source: BufferGeometry, color: number, x: number, y: number, z: number,
        finish: Finish = 'shell', rotation?: Angles) {
    const g = source.index ? source.toNonIndexed() : source;
    if (rotation) g.applyQuaternion(new Quaternion().setFromEuler(new Euler(...rotation)));
    g.translate(x, y, z);
    if (this.back) g.rotateY(Math.PI);
    g.deleteAttribute('uv');
    const colors = new Float32Array(g.getAttribute('position').count * 3);
    const tint = new Color(color);
    for (let i = 0; i < colors.length; i += 3) tint.toArray(colors, i);
    g.setAttribute('color', new BufferAttribute(colors, 3));
    if (!this.batches.has(finish)) this.batches.set(finish, []);
    this.batches.get(finish)!.push(g);
  }

  box(color: number, x: number, y: number, z: number, w: number, h: number, d: number,
      radius = 0, finish: Finish = 'shell', rotation?: Angles) {
    const geometry = radius ? new RoundedBoxGeometry(w, h, d, 1, radius) : new BoxGeometry(w, h, d);
    this.shape(geometry, color, x, y, z, finish, rotation);
  }

  disc(color: number, x: number, y: number, z: number, r: number, depth: number,
       finish: Finish = 'shell', sides = 20, axis: 'x'|'y'|'z' = 'z') {
    const geometry = new CylinderGeometry(r, r, depth, sides);
    if (axis === 'z') geometry.rotateX(Math.PI/2);
    if (axis === 'x') geometry.rotateZ(Math.PI/2);
    this.shape(geometry, color, x, y, z, finish);
  }

  ring(color: number, x: number, y: number, z: number, r: number, wire: number,
       finish: Finish = 'metal', sides = 24) {
    this.shape(new TorusGeometry(r, wire, 6, sides), color, x, y, z, finish);
  }

  screw(x: number, y: number, z: number, r = 2) {
    this.disc(dark, x, y, z, r*1.42, .35, 'matte', 16);
    this.disc(steel, x, y, z+.2, r, .5, 'metal', 12);
    for (const angle of [.45, .45 + Math.PI/2]) {
      this.box(dark, x, y, z+.46, r*1.4, r*.32, .06, 0, 'matte', [0,0,angle]);
    }
  }

  print(x: number, y: number, z: number, w: number, h: number,
        draw: (ink: Ink) => void, options: PrintOptions = {}) {
    const canvas = document.createElement('canvas');
    const density = options.density ?? 7;
    canvas.width = Math.ceil(w*density);
    canvas.height = Math.ceil(h*density);
    const pen = canvas.getContext('2d')!;
    pen.scale(canvas.width/w, canvas.height/h);
    draw(new Ink(pen));
    const map = new CanvasTexture(canvas);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 4;

    // Only the thin ink and window highlights blend. Cut out the drills and
    // notches in opaque printed surfaces so they still write a solid depth.
    const transparent = !!(options.glass || options.lettering);
    const material = new MeshStandardMaterial({
      map, roughness: options.glass ? .19 : .53, metalness: .06,
      alphaTest: transparent ? 0 : .35, transparent, depthWrite: !transparent,
      emissive: 0xffffff, emissiveMap: map, emissiveIntensity: options.light ?? 0
    });
    const mesh = new Mesh(new PlaneGeometry(w, h), material);
    if (options.rotation) mesh.rotation.set(...options.rotation);
    mesh.position.set(x, y, z);
    if (this.back) {
      mesh.position.x *= -1;
      mesh.position.z *= -1;
      mesh.rotateOnWorldAxis(new Vector3(0, 1, 0), Math.PI);
    }
    this.parts.push(mesh);
  }

  finish() {
    for (const [finish, pieces] of this.batches) {
      const material = new MeshStandardMaterial({ vertexColors: true, ...finishes[finish] });
      this.parts.push(new Mesh(mergeGeometries(pieces), material));
    }
    this.batches.clear();
    this.body.add(...this.parts);
    const bounds = new Box3().setFromObject(this.body, true);
    const radius = bounds.getSize(new Vector3()).length() / 2;
    this.body.position.copy(bounds.getCenter(new Vector3())).negate();
    const object = new Group();
    object.add(this.body);
    object.scale.setScalar(.995/radius);
    return object;
  }

  dispose() {
    for (const {geometry, material} of this.parts) {
      geometry.dispose();
      material.map?.dispose();
      material.dispose();
    }
    this.parts.length = 0;
    this.body.clear();
  }
}
