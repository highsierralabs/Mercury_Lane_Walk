import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { bundle } from '../../scripts/support.mjs';

const { bindLock } = runInNewContext(await bundle('src/movement/lock.ts') + ';Lane');

test('only the current lock turns the view and only unexpected loss pauses', () => {
  // Model the DOM event order independently of headless browser permissions.
  const doc = new EventTarget(), listeners = new AbortController();
  const pose = { yaw:0, pitch:0 };
  const surface = { ownerDocument:doc, requestPointerLock() {} };
  doc.exitPointerLock = () => { doc.pointerLockElement = null; };
  const change = element => {
    doc.pointerLockElement = element;
    doc.dispatchEvent(new Event('pointerlockchange'));
  };
  const motion = () => Object.assign(new Event('mousemove'), { movementX:100, movementY:-20 });
  let grants = 0, losses = 0;
  const lock = bindLock(surface, pose, listeners.signal, () => grants++, () => losses++);

  lock.request();
  change(surface);
  doc.dispatchEvent(motion());
  assert.deepEqual(pose, { yaw:.3, pitch:.06 });
  lock.release();
  change(null);
  doc.dispatchEvent(motion());
  assert.equal(losses, 0);
  lock.request();
  lock.release();
  change(surface); // Browser granted after the player opened a menu.
  assert.equal(doc.pointerLockElement, null);
  assert.equal(grants, 1);

  lock.request();
  change(surface);
  assert.deepEqual(pose, { yaw:.3, pitch:.06 });
  doc.dispatchEvent(motion());
  assert.deepEqual(pose, { yaw:.6, pitch:.12 });
  change(null);
  change(null);
  assert.equal(grants, 2);
  assert.equal(losses, 1);
  listeners.abort();
});
