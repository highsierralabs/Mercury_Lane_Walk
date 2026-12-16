import type { Exhibit, Item, Pose } from '../contracts';
import { board } from './board';
import { radio } from './radio';
import { tape } from './tape';
import { Workbench } from './workbench';

export const items: Item[] = [
  { id: 'radio', name: 'Pocket radio', shop: 'Shortwave', code: 'A 02',
    detail: 'The dial is still set to 94.0 FM.', position: [3.6, 7, 1.19] },
  { id: 'board', name: 'Logic board', shop: 'Patch Bay', code: 'B 07',
    detail: 'A PB–08 with a fresh test sticker on the back.', position: [-3.6, 23, 1.14] },
  { id: 'tape', name: 'UMBRA · VHS', shop: 'Last Rewind', code: 'V 09',
    detail: 'Rental V 09. Somebody forgot to rewind it.', position: [3.6, 32, 1.1] }
];

export function nearby(pose: Pose): Item | null {
  const { x, y, z, yaw, pitch } = pose;
  for (const item of items) {
    const [u,v,h] = item.position;
    const dx = u-x, dy = v-y, dz = h-z;
    // Reach is measured along the ground. The generous view cone lets the
    // prompt appear on approach, without demanding precise aim at a tiny prop.
    if (dx*dx + dy*dy > 3.1**2) continue;
    const along = Math.sin(yaw)*dx + Math.cos(yaw)*dy;
    const forward = along*Math.cos(pitch) + dz*Math.sin(pitch);
    if (forward > .07*Math.hypot(dx,dy,dz)) return item;
  }
  return null;
}

const build = { board, radio, tape };

export function createExhibit(item: Item): Exhibit {
  const bench = new Workbench();
  build[item.id](bench);
  const object = bench.finish();
  const tilt = item.id === 'radio' ? .17 : .29;
  const yaw = item.id === 'board' ? .29 : -.315;
  object.rotation.set(tilt, yaw, .035, 'XYZ');
  let time = 0;
  let handled = false;

  return {
    object,
    rotate(dx, dy) {
      if (!dx && !dy) return;
      handled = true;
      object.rotation.y += dx*.013;
      object.rotation.x = Math.max(-Math.PI/2, Math.min(Math.PI/2, object.rotation.x + dy*.013));
    },
    tick(dt) {
      // A small change of angle catches the light. Stay put after the first drag.
      if (handled) return;
      time += dt;
      object.rotation.y = yaw + Math.sin(time*.72)*.075;
      object.rotation.x = tilt + Math.sin(time*.85)*.025;
    },
    dispose() {
      object.removeFromParent();
      bench.dispose();
      object.clear();
    }
  };
}
