import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runInNewContext } from 'node:vm';
import { bundle } from '../../scripts/support.mjs';

const load = async file => runInNewContext(await bundle(file) + ';Lane');
const { walk, look } = await load('src/movement/walk.ts');
const { entrance } = await load('src/contracts/index.ts');
const { fixture } = await load('fixtures/scene.ts');
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} differs from ${b}`);

test('normalised diagonals, slow input, capped stalls and grounded turning', () => {
  const p = entrance(), start = entrance();
  walk(p, [], 3, 1, 1, 0);
  near(Math.hypot(p.x, p.y - start.y), .21);
  walk(p, [], .1, -1, -1, 0);
  near(p.x, start.x);
  near(p.y, start.y);
  look(p, Math.PI/2, -8);
  assert.ok(p.pitch > 1.4 && p.pitch < Math.PI/2);
  walk(p, [], .1, 0, .25, 0);
  near(p.x, .0525);
  near(p.y, start.y);
  near(p.z, start.z);
  look(p, 0, 8);
  assert.ok(p.pitch < -1.4 && p.pitch > -Math.PI/2);
  const q = { ...p };
  walk(q, [], .1, 0, 1, -1);
  for (let i = 0; i < 6; i++) walk(p, [], 1/60, 0, 1, -1);
  for (const key of ['x', 'y', 'yaw']) near(p[key], q[key]);
});

test('stop at a visitor, slide along their side and return from the club', () => {
  const p = entrance(), [visitor] = fixture.obstacles;
  function travel(frames, right, forward) {
    for (let i = 0; i < frames; i++) {
      walk(p, [visitor], .1, right, forward, 0);
      assert.ok(Math.hypot(p.x - visitor.x, p.y - visitor.y) >= visitor.radius + .28 - 1e-9);
    }
  }
  travel(40, 0, 1);
  near(p.y, visitor.y - visitor.radius - .28);
  travel(8, 1, 1);
  assert.ok(p.x > .7 && p.y > visitor.y);
  travel(310, 0, 1);
  near(p.y, 63.35);
  travel(330, 0, -1);
  near(p.y, -1.18);
});

test('multiple contacts at a rail, following a wall and leaving a corner', () => {
  const p = entrance();
  const rail = [2, 2.3, 2.6].map(y => ({ x:2.85, y, radius:.1, name:'Rail' }));
  const step = (right, forward) => {
    walk(p, rail, .1, right, forward, 0);
    assert.ok(Math.abs(p.x) <= 2.9 && p.y >= -1.18 && p.y <= 63.35);
    for (const post of rail) assert.ok(Math.hypot(p.x - post.x, p.y - post.y) >= .38 - 1e-9);
  };
  for (let i = 0; i < 25; i++) step(1, -1);
  near(p.x, 2.9);
  near(p.y, -1.18);
  for (let i = 0; i < 40; i++) step(1, 1);
  near(p.x, 2.9);
  assert.ok(p.y > 1.6 && p.y < 1.7);
  for (let i = 0; i < 5; i++) step(-1, 0);
  for (let i = 0; i < 12; i++) step(0, 1);
  assert.ok(p.x < 2 && p.y > 4);
});
