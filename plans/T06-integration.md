---
id: T06-integration
title: Arrival and live walkthrough
status: draft
depends_on: [T01, T02, T03, T04, T05]
owns: [src/app/**, tests/app/**]
reads: [architecture.md, AGENTS.md, src/contracts/**]
updated: 2026-12-16
---

# T06 · Arrival and live walkthrough

## 1. Purpose

Enter the street directly and move naturally between walking, looking at an item, pausing and resetting.

## 2. Context and orientation

Read the design and AGENTS.md. §§1–4 define the experience. The live street should dominate the first frame. Use a bespoke title treatment, a clear entry action and unobtrusive, readable hints. Keep touch controls away from menus.

## 3. Scope

Write only the owned paths above and this plan. Put disposable work in `.scratch/T06/`. Report any needed shared change to T00. Follow the non-goals in §1.

## 4. Interfaces

Orchestrate feature factories through src/contracts. Own the browser entry, styles, state machine, one simulation clock and production scenarios. No direct private feature state.

## 5. Plan of work

**M1.** Compose the prepared assets, renderer and controls. Synchronize modal states with the pointer, focus, sound and scene clock. Handle missing graphics and release all resources.

**M2.** Produce a clean standalone candidate, run bounded checks on its actual bytes, document faults on disposable copies and hand off a separate build to a fresh tester.

## 6. Validation and acceptance

Run `npm run task -- T06` and require exit 0. Traverse both ways and open each inspection on the production file. Test pause, blur, reset, sound and graphics failure on desktop and emulated mobile layouts. Inspect visual and audible evidence per §6. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Build into ignored output and retest the same bytes. Do not patch the emitted file. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [ ] M1 and M2 after approval and dependencies.

## 9. Surprises and discoveries

None yet.

## 10. Decision log

2026-12-16 · Keep one owner for state changes to avoid conflicting focus and sound.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Pending approval and execution.
