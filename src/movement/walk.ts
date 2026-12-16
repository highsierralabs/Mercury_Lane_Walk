import type { Disc, Pose } from '../contracts';

// Limits are for the centre of the walker, already inset from the scenery.
const SIDE = 2.90, CURB = -1.18, DOORS = 63.35;
const RADIUS = .28, SPEED = 2.1, TURN_RATE = 2;
const MAX_PITCH = 1.45;

export function look(pose:Pose, right:number, down:number):void {
  pose.yaw += right;
  pose.pitch = Math.max(-MAX_PITCH, Math.min(MAX_PITCH, pose.pitch - down));
}

// Sweep to the first contact, then spend the remaining distance along its
// tangent. Re-sweep that segment too, for adjacent people and wall corners.
function slide(p:Pose, dx:number, dy:number, obstacles:Disc[]):void {
  for (let contact = 0; contact < 4; contact++) {
    const length2 = dx*dx + dy*dy;
    if (length2 < 1e-18) return;
    let travel = 1, nx = 0, ny = 0;
    if (p.x + dx > SIDE || p.x + dx < -SIDE) {
      travel = ((dx > 0 ? SIDE : -SIDE) - p.x) / dx;
      nx = dx > 0 ? -1 : 1;
    }
    if (p.y + travel*dy > DOORS || p.y + travel*dy < CURB) {
      travel = ((dy > 0 ? DOORS : CURB) - p.y) / dy;
      nx = 0;
      ny = dy > 0 ? -1 : 1;
    }
    for (const body of obstacles) {
      const x = p.x - body.x, y = p.y - body.y, radius = body.radius + RADIUS;
      if (Math.abs(x) > radius + Math.abs(dx) || Math.abs(y) > radius + Math.abs(dy)) continue;
      const approach = -(x*dx + y*dy);
      if (approach <= 1e-12) continue; // Tangent or leaving.
      const gap = Math.max(0, x*x + y*y - radius*radius);
      const discriminant = approach*approach - length2*gap;
      if (discriminant <= 0) continue;
      // First root of |(x,y) + t*(dx,dy)|² = radius², stable at contact.
      const hit = gap / (approach + Math.sqrt(discriminant));
      if (hit >= travel) continue;
      travel = hit;
      nx = (x + dx*hit) / radius;
      ny = (y + dy*hit) / radius;
    }
    p.x += dx*travel;
    p.y += dy*travel;
    if (travel === 1) return;
    const inward = dx*nx + dy*ny;
    dx = (dx - inward*nx) * (1 - travel);
    dy = (dy - inward*ny) * (1 - travel);
  }
}

/** Local axes in [-1,1]. Keep analogue speeds, cap diagonals and paused frames. */
export function walk(p:Pose, obstacles:Disc[], dt:number, right:number, forward:number, turn:number):void {
  if (!(dt > 0) || !(right || forward || turn)) return;
  const elapsed = Math.min(dt, .1);
  const count = Math.ceil(elapsed * 60);
  const step = elapsed / count;
  const distance = SPEED * step / Math.max(1, Math.hypot(right, forward));
  const angle = TURN_RATE * turn * step;
  for (let i = 0; i < count; i++) {
    // Integrate at the midpoint of the turn. Looking up never slows a walk.
    const yaw = p.yaw + angle/2, sin = Math.sin(yaw), cos = Math.cos(yaw);
    p.yaw += angle;
    slide(p, (sin*forward + cos*right)*distance, (cos*forward - sin*right)*distance, obstacles);
  }
}
