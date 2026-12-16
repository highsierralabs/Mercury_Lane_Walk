---
id: T03-movement
title: Walk, look and collide
status: done
depends_on: [T00]
owns: [src/movement/**, tests/movement/**]
reads: [architecture.md, AGENTS.md, src/contracts/**]
updated: 2026-12-16
---

# T03 · Walk, look and collide

## 1. Purpose

Move around groups, approach a counter and turn back using mouse and keyboard or two thumbs.

## 2. Context and orientation

Read the design and AGENTS.md. Use metre coordinates from §4. Preserve a continuous path around the four standing groups and the club queue. Leave the street visible from the safe edge.

## 3. Scope

Write only the owned paths above and this plan. Put disposable work in `.scratch/T03/`. Report any needed shared change to T00. Follow the non-goals in §1.

## 4. Interfaces

Consume the common pose, collision data and control interfaces. Expose a grounded step and interruption-safe input binding. Own any touch-control styling unique to this module.

Pass the canvas and the full-screen, pointer-transparent touch host to `createController`. Use the same pose reference for the camera, audio and interactions. For desktop entry or resume, call `setActive(true, true)` inside the gesture. Deactivate before opening a menu or exhibit. Only an unexpected loss of an acquired lock calls `onLockLost`. Missing or denied lock leaves canvas dragging available.

Touch layouts expose `[data-control="move"]` while walking. The joystick reaches full speed at 32% of its diameter from centre. A swipe beginning on the canvas controls the view. Give both gestures room to cross the other region. Reserve the lower left for the pad and its safe-area margin.

## 5. Plan of work

**M1.** Solve walk and slide with bounded time steps and normalized diagonal speed. Exercise corners, reversing and a path around obstacles.

**M2.** Add keyboard, pointer lock, drag fallback and independent movement and look touches. Clear captures on cancel, blur or modal state. Do not let menu gestures leak.

## 6. Validation and acceptance

Run `npm run task -- T03` and require exit 0. Exercise slow and reversed input, releasing either finger and walking after cancellation. Use a fixture for repeated slide and reachability tests. Inspect control placement and route at integration. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Replay from the entrance with cleared input. Reset isolated browser profiles between runs. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [x] 2026-12-16 · Reconciled with the current design, dependencies, inputs and shared contracts.
- [x] 2026-12-16 · 15:18 UTC · Started against frozen T00, deadline 15:52 UTC. Isolated fixture work precedes integration.
- [x] 2026-12-16 · M1 · Grounded movement and sliding. Initial isolated task passed at 15:23 UTC. The decoded production route also passed both ways at 15:25 UTC.
- [x] 2026-12-16 · M2 · Keyboard, mouse and independent touch input. Hardened late lock grants and gesture interruption. Final isolated check and browser pass at 15:32 UTC.
- [x] 2026-12-16 · Isolated acceptance complete. Hand off route and control evidence to T06. No shared interface changes.

## 9. Surprises and discoveries

2026-12-16 · Headless Chromium denied a lock request in the local file fixture. A direct call on a fresh fixture returned WrongDocumentError. Dragging still worked. Consecutive CDP touch moves arrived across frame boundaries. Waiting for presentation before sampling fixed the probe. After reversing into the curb, the probe needed to move forward to test independent release.

## 10. Decision log

2026-12-16 · Constrain the player to the public aisle to avoid leaving the finished set.

2026-12-16 · Use a 0.28 m player radius, sweep the next segment against the expanded discs and slide the remaining motion along the tangent. Inset centre bounds are ±2.90 m laterally and −1.18 to 63.35 m along the street. Keep the shared entrance and 1.65 m eye height. Move at 2.1 m/s and cap long frames at 0.1 s.

2026-12-16 · Left and right arrows turn, up and down advance and reverse. WASD offers strafing. One touch owns the fixed movement pad and a second owns the canvas regardless of where either moves. The application owns pause, modal state and their keys.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

2026-12-16 · The movement solver reached Shortwave (2.5, 7), Patch Bay (−2.5, 23), Last Rewind (2.5, 32) and the doors (0, 63.35), then returned to the exact entrance within 0.0000001 m. The decoded market held 55 discs. The smallest sampled clearance from expanded discs along this route was 0.25 m.

For an integration walk, use the west side at x = −1 from y = 7 through 32, the east side at x = 1.4 from y = 32 through 55 and then the centre to the club. Approach the counters sideways from those lanes at the named landmarks. The solver check establishes navigability. Visual clearance of the rendered market remains for integration.

2026-12-16 · `npm run task -- T03` exited 0 in 1.6 s. Strict compilation and four tests passed. Three exercise motion and collision, including a rail against a wall. One models DOM lock events for acquisition, voluntary exit, a late grant, resume and an unexpected loss. Native lock acquisition is still unverified.

An offline fixture ran in isolated Chromium profiles on ANGLE D3D11, GeForce RTX 4070 SUPER. At 1280 × 720, tested keyboard movement and turning, mouse drag, lock denial with drag recovery, a synthetic blur, reset and disable/resume. At 412 × 869 and 1180 × 820, concurrent CDP contacts controlled slow travel, reversal and looking. Releasing one pointer at a time used synthetic pointer-up by ID. CDP cancellation, a fresh gesture and disabling mid-gesture left no residual travel. Captures showed a lower-left pad about 115 and 148 CSS pixels across respectively, within both screens. Profiles closed in finally blocks. Physical Android and integrated HUD clearance remain outside these observations.
