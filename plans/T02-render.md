---
id: T02-render
title: Street lighting and rendering
status: ready
depends_on: [T00]
owns: [src/render/**, tests/render/**]
reads: [architecture.md, AGENTS.md, src/contracts/**]
updated: 2026-12-16
---

# T02 · Street lighting and rendering

## 1. Purpose

See a continuous, richly lit night market with working stalls, showers, projections and a moving crowd.

## 2. Context and orientation

Read the design and AGENTS.md. The unlit geometry trial in §2 preserves silhouette but flattens depth. Use original material and lamp data, cool shadows and warm pools. Read source reference stills for the film’s light hierarchy.

## 3. Scope

Write only the owned paths above and this plan. Put disposable work in `.scratch/T02/`. Report any needed shared change to T00. Follow the non-goals in §1.

## 4. Interfaces

Read the versioned scene and pose contracts. Provide a renderer with resize, frame and cleanup calls. Camera and clock come from the app.

## 5. Plan of work

**M1.** Render the fixture, then the prepared packet with spatial culling and animation. Correct handedness, near plane, legibility, occlusion and pose loops.

**M2.** Build wet reflections, pixel grain, steam, rain and controlled glow. Scale effect cost for touch and cap drawing-buffer size. Record the actual graphics renderer and the weakest view.

## 6. Validation and acceptance

Run `npm run task -- T02` and require exit 0. Inspect wide and narrow captures from gate, stove, VHS, club and reverse approach. Check timed changes, resize and failures. No claims of physical phone speed. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Rebuild from source and a validated packet. Revert a failed visual experiment within the owned module by hand. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [x] 2026-12-16 · Reconciled with the current design, dependencies, inputs and shared contracts.
- [ ] M1 and M2 after approval and dependencies.

## 9. Surprises and discoveries

None yet.

## 10. Decision log

2026-12-16 · Use real-time shading to retain parallax and arbitrary views.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Pending approval and execution.
