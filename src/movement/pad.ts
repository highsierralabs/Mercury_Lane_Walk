const styles = `
.mlw-look, .mlw-pad {
  touch-action: none;
  user-select: none;
  -webkit-touch-callout: none;
}
.mlw-look { cursor: grab }
.mlw-look:active { cursor: grabbing }
.mlw-pad {
  position: fixed;
  left: calc(env(safe-area-inset-left, 0px) + clamp(20px, 6vmin, 52px));
  bottom: calc(env(safe-area-inset-bottom, 0px) + clamp(24px, 7vmin, 58px));
  width: clamp(114px, 28vmin, 148px);
  aspect-ratio: 1;
  box-sizing: border-box;
  border-radius: 50%;
  border: 1px solid rgb(255 242 216 / 49%);
  background: radial-gradient(circle, #091a2d40 26%, #08121f85);
  box-shadow: inset 0 0 14px #07102255, 0 2px 12px #03081240;
  backdrop-filter: blur(5px);
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
}
.mlw-pad > i {
  position: absolute;
  inset: 33%;
  border-radius: 50%;
  background: radial-gradient(circle at 48% 42%, #c5ffffed, #6cf5f4d9 58%, #25ceddbb);
  border: 1px solid #eaffffba;
  box-shadow: 0 0 13px #38ecf073, 0 2px 6px #0318277a;
  transition: transform 90ms ease-out;
  pointer-events: none;
}
.mlw-pad[data-held] > i { transition: none }
@media (prefers-reduced-motion: reduce) {
  .mlw-pad > i { transition: none }
}
`;

/** The host passes all other touches through to the scene. */
export function mountPad(host:HTMLElement) {
  const sheet = document.createElement('style');
  sheet.textContent = styles;
  const pad = document.createElement('div');
  pad.className = 'mlw-pad';
  pad.dataset.control = 'move';
  pad.setAttribute('aria-hidden', 'true');
  pad.hidden = true;
  const thumb = document.createElement('i');
  pad.append(thumb);
  host.append(sheet, pad);

  const axis = { right: 0, forward: 0 };
  let centreX = 0, centreY = 0, radius = 1;
  function start(x:number, y:number):void {
    // Measure once per gesture. Moves only update the compositor transform.
    const rect = pad.getBoundingClientRect();
    centreX = rect.left + rect.width/2;
    centreY = rect.top + rect.height/2;
    radius = Math.max(1, rect.width * .32);
    pad.setAttribute('data-held', '');
    move(x, y);
  }
  function move(x:number, y:number):void {
    const dx = x - centreX, dy = y - centreY;
    const distance = Math.hypot(dx, dy);
    const scale = distance > radius ? radius / distance : 1;
    thumb.style.transform = `translate(${dx*scale}px, ${dy*scale}px)`;
    // Small neutral zone so resting a thumb does not move the player.
    const deadZone = .13;
    const speed = Math.max(0, Math.min(1, (distance / radius - deadZone) / (1 - deadZone)));
    const gain = distance ? speed / distance : 0;
    axis.right = dx * gain;
    axis.forward = -dy * gain;
  }
  function release():void {
    axis.right = axis.forward = 0;
    pad.removeAttribute('data-held');
    thumb.style.transform = '';
  }
  function dispose():void {
    pad.remove();
    sheet.remove();
  }
  return { pad, axis, start, move, release, dispose };
}
