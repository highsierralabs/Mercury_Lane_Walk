import type { Pose } from '../contracts';
import { look } from './walk';

/** A lock request can finish after pause, reset, or even disposal. The DOM
 * owns the cursor. Only a confirmed grant for this walk can rotate the view.
 */
export function bindLock(surface:HTMLCanvasElement, pose:Pose, signal:AbortSignal,
                         onGrant:()=>void, onLoss:()=>void) {
  const doc = surface.ownerDocument;
  const owns = () => doc.pointerLockElement === surface;
  let pending:{ eventOnly:boolean } | undefined;
  let since:number | undefined;

  // Block absolute dragging during the short gaps between browser state
  // changes and delivery of pointerlockchange, on both entry and exit.
  const engaged = () => since !== undefined || owns();
  function release():void {
    pending = undefined;
    since = undefined;
    if (owns()) doc.exitPointerLock();
  }
  function request():void {
    if (pending || engaged() || !surface.requestPointerLock) return;
    const attempt = { eventOnly:false };
    pending = attempt;
    const denied = () => {
      if (pending === attempt) pending = undefined;
    };
    try {
      // Older implementations return void and only send DOM events.
      const result = surface.requestPointerLock();
      attempt.eventOnly = !result;
      result?.then(() => {
        if (!pending && since === undefined && owns()) doc.exitPointerLock();
      }, denied);
    } catch {
      denied(); // Dragging remains available without any mode change.
    }
  }
  doc.addEventListener('pointerlockerror', () => {
    // A delayed error from an earlier request must not cancel a fresh one.
    if (pending?.eventOnly) pending = undefined;
  }, { signal });
  doc.addEventListener('pointerlockchange', e => {
    if (owns()) {
      if (since !== undefined) return;
      if (!pending) return release(); // Late grant after a voluntary exit.
      pending = undefined;
      since = e.timeStamp;
      onGrant();
    } else if (since !== undefined) {
      since = undefined;
      onLoss();
    }
  }, { signal });
  doc.addEventListener('mousemove', e => {
    if (since !== undefined && e.timeStamp >= since && owns()) {
      look(pose, e.movementX * .003, e.movementY * .003);
    }
  }, { signal });
  return { engaged, request, release };
}
