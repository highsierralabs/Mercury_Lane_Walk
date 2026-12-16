import { entrance, type CreateController } from '../contracts';
import { bindLock } from './lock';
import { mountPad } from './pad';
import { look, walk } from './walk';

const bindings = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
]);

export const createController:CreateController = ({ surface, touchHost, touch, obstacles, onLockLost }) => {
  const pose = entrance();
  const stick = mountPad(touchHost);
  const listeners = new AbortController();
  const { signal } = listeners;
  const keys = new Set<string>();
  let active = false;
  let moveId:number | undefined;
  let drag:{ id:number; x:number; y:number; gain:number } | undefined;
  const lock = bindLock(surface, pose, signal,
    () => { if (drag) release(drag.id); },
    () => { clear(); onLockLost(); });

  function release(id:number):void {
    if (moveId === id) {
      moveId = undefined;
      stick.release();
      if (stick.pad.hasPointerCapture(id)) stick.pad.releasePointerCapture(id);
    }
    if (drag?.id === id) {
      drag = undefined;
      if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
    }
  }
  function releasePointers():void {
    if (moveId !== undefined) release(moveId);
    if (drag) release(drag.id);
  }
  function clear():void {
    keys.clear();
    releasePointers();
  }

  function startPointer(e:PointerEvent):void {
    if (!active || e.button !== 0 || lock.engaged()) return;
    const moving = e.currentTarget === stick.pad;
    if (moving && (!touch || moveId !== undefined)) return;
    if (!moving && drag) return;
    e.preventDefault();
    const target = moving ? stick.pad : surface;
    // Never start movement from a contact that has already ended.
    try { target.setPointerCapture(e.pointerId); } catch { return; }
    if (moving) {
      moveId = e.pointerId;
      stick.start(e.clientX, e.clientY);
    } else {
      const gain = e.pointerType === 'mouse' ? .0035 : 2.9 / Math.max(370, Math.min(660, surface.clientWidth));
      drag = { id:e.pointerId, x:e.clientX, y:e.clientY, gain };
    }
  }
  function movePointer(e:PointerEvent):void {
    if (!active) return;
    if (e.pointerType === 'mouse' && !(e.buttons & 1)) {
      release(e.pointerId);
    } else if (moveId === e.pointerId) {
      stick.move(e.clientX, e.clientY);
    } else if (drag?.id === e.pointerId && !lock.engaged()) {
      look(pose, (e.clientX - drag.x)*drag.gain, (e.clientY - drag.y)*drag.gain);
      drag.x = e.clientX;
      drag.y = e.clientY;
    }
  }
  const gestureTargets:HTMLElement[] = [stick.pad, surface];
  for (const element of gestureTargets) {
    element.addEventListener('pointerdown', startPointer, { signal });
    // A stationary thumb can be held down for the entire length of the lane.
    if (touch) element.addEventListener('contextmenu', e => {
      if (active) e.preventDefault();
    }, { signal });
  }
  window.addEventListener('pointermove', movePointer, { signal });
  window.addEventListener('resize', releasePointers, { signal });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    window.addEventListener(name, e => release(e.pointerId), { signal, capture:true });
  }

  window.addEventListener('keydown', e => {
    if (!active || !bindings.has(e.code) || e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
    e.preventDefault();
    if (!e.repeat) keys.add(e.code);
  }, { signal });
  window.addEventListener('keyup', e => keys.delete(e.code), { signal, capture:true });
  window.addEventListener('blur', clear, { signal });
  window.addEventListener('pagehide', clear, { signal });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clear();
  }, { signal });

  function step(dt:number):void {
    if (!active) return;
    const right = Number(keys.has('KeyD')) - Number(keys.has('KeyA'));
    const forward = Number(keys.has('KeyW') || keys.has('ArrowUp'))
      - Number(keys.has('KeyS') || keys.has('ArrowDown'));
    const turn = Number(keys.has('ArrowRight')) - Number(keys.has('ArrowLeft'));
    walk(pose, obstacles, dt, right + stick.axis.right, forward + stick.axis.forward, turn);
  }
  function setActive(enabled:boolean, requestLock = false):void {
    if (signal.aborted) return;
    active = enabled;
    stick.pad.hidden = !(enabled && touch);
    surface.classList.toggle('mlw-look', enabled);
    if (!enabled) {
      clear();
      lock.release();
    } else if (requestLock && !touch) {
      lock.request();
    }
  }
  function reset():void {
    clear();
    Object.assign(pose, entrance());
  }
  function dispose():void {
    setActive(false);
    listeners.abort();
    stick.dispose();
  }
  return { pose, step, setActive, reset, dispose };
};
