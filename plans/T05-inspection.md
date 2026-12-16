---
id: T05-inspection
title: Merchandise close-ups
status: done
depends_on: [T00]
owns: [src/inspection/**, tests/inspection/**]
reads: [architecture.md, AGENTS.md, src/contracts/**]
updated: 2026-12-16
---

# T05 · Merchandise close-ups

## 1. Purpose

Let a curious visitor examine a pocket radio, a circuit board and a VHS cassette from the corresponding stalls.

## 2. Context and orientation

Read the design and AGENTS.md. Look at the original E1 Shortwave, W3 Patch Bay and E4 Last Rewind stock. Match its low-poly styling and accent colors. No transaction, collection or progress system.

## 3. Scope

Write only the owned paths above and this plan. Put disposable work in `.scratch/T05/`. Report any needed shared change to T00. Follow the non-goals in §1.

## 4. Interfaces

Read the item, pose and inspection types in src/contracts. Provide selection by proximity and view, item meshes, controls and cleanup. Integration owns the modal state.

## 5. Plan of work

**M1.** Make each item distinct at close range with knobs, traces, reels and labels. Show the front and back in isolation.

**M2.** Add discoverable contextual prompts, opening and drag rotation for mouse and touch. Close from any angle without changing the walking pose.

## 6. Validation and acceptance

Run `npm run task -- T05` and require exit 0. Check three truthful item views and distant non-selection. Verify a rotation changes the picture and closing restores control. Check narrow screens, input interruption and repeated openings. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Dispose previous objects and replay the opening from a clean fixture. No stored player state. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [x] 2026-12-16 · Reconciled with the current design, dependencies, inputs and shared contracts.
- [x] 2026-12-16 15:27 UTC · Started after T00. Read project guidance, design, scope and contracts. Deadline 16:05 UTC. Check-only budget at most six minutes and at most half of product time.
- [x] 2026-12-16 15:35 UTC · First pass complete on all three pieces, their backs, shop metadata and interaction. Begin isolated rendering with a three-minute deadline at 15:38 UTC.
- [x] 2026-12-16 15:36 UTC · M1 · Inspected both faces of each object at 800 px, then each front at 340 px. Visible twin reels and skyline, cyan tuner and antenna, keyed board, three chips, switch bank and two blue capacitors. The first isolated run found a mistaken blank-stage assumption. Measured an independent renderer control and reran successfully. Check-only interval approximately 1 min 45 s.
- [x] 2026-12-16 15:38 UTC · Refined stencil alignment, softened small lettering, moved the spine print onto the outer edge, added side sockets and adjusted the opening angle. Final isolated check deadline 15:40 UTC.
- [x] 2026-12-16 15:39 UTC · M2 · The isolated selection and rotation case passed. Verified desktop and narrow captures, including the VHS spine. Sent T06 the dimensions, controls and light positions.

## 9. Surprises and discoveries

The first cleanup check expected zero textures and found one after radio disposal. The installed renderer binds its own DFG lookup for standard materials. A separate, fully disposed plain control plane rendered before loading any exhibit left exactly one texture and zero geometries. Compare that measured baseline after every close. All six closes matched the control. No product repair needed for disposal.

The stock is part of a few larger material batches in the source. Its construction in retail/gear.py and retail/video.py provides the silhouettes and E4 cover art, while the shop reference shows the UMBRA skyline, dial colours and twin reels.

## 10. Decision log

2026-12-16 · Use three actual stock types so inspection matches its surroundings. Build fresh geometry, batch opaque parts by finish, and draw the silk, rental art and LCD locally onto canvas maps. The W3 through holes and E4 reel windows show depth as they turn. Use a 3.1 m horizontal reach and a broad forward view for discovery. Rotation takes CSS deltas and stops the introductory drift on first touch or drag.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

2026-12-16 · Ran `npm run task -- T05` three times. The first run exposed the renderer baseline assumption above. The control-adjusted run passed in 3.9 s and the final run passed in 4.0 s after the visual refinements. Each ran an isolated TypeScript check and one parameterized R5 browser case offline in Chromium on ANGLE D3D11, RTX 4070 SUPER. The final fixture reported 13,476 triangles / 14 draw calls for the radio, 35,782 / 11 for the board and 22,242 / 11 for the cassette.

Selected the three items at (0.9, 7), (−1.1, 23) and (1.35, 32) looking slightly toward the stall. Looking away or starting at the distant street edge yielded no item. After a 242 CSS pixel turn the captured pixels changed for every model. The 800 px views showed distinct service labels, solder pads and reel locks on the reverse. At 340 px the large artwork and silhouettes stayed recognizable, while some small print was too fine to read. Reopened each, turned it and closed it at a different angle. No shader or page errors. Renderer geometry and texture counts returned to the empty control after every close. Browser contexts closed in finally. Local captures are under `.scratch/T05/` with front, back and narrow suffixes and `tape-spine.png`.

The miniature labels, model numbers and details extend the source designs. No source meshes, external images or fonts were copied. The fixture exercises the exhibit contract directly. T06 still needs to verify the surrounding prompt, real pointer and touch interruption, and restoration of the walking pose and control. No physical Android, integrated release or fault-injection result is claimed here. No contract changes, outstanding incidents or failed product repairs. About nine minutes of product work and under three minutes of check-only work, within the agreed limits.
