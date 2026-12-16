---
id: T03-movement
title: Walk, look and collide
status: ready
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
- [ ] M1 and M2 after approval and dependencies.

## 9. Surprises and discoveries

None yet.

## 10. Decision log

2026-12-16 · Constrain the player to the public aisle to avoid leaving the finished set.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Pending approval and execution.
