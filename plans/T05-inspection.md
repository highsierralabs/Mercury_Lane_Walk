---
id: T05-inspection
title: Merchandise close-ups
status: ready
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
- [ ] M1 and M2 after approval and dependencies.

## 9. Surprises and discoveries

None yet.

## 10. Decision log

2026-12-16 · Use three actual stock types so inspection matches its surroundings.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Pending approval and execution.
