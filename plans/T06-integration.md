---
id: T06-integration
title: Arrival and live walkthrough
status: in-progress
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

**Framing study.** Before integration use T02’s completed gate images to choose title framing, control hierarchy and touch spacing. Static, ignored mock-up only. Keep application code and test runs for the integrated wave.

**M1.** Compose the prepared assets, renderer and controls. Synchronize modal states with the pointer, focus, sound and scene clock. Handle missing graphics and release all resources.

**M2.** Produce a clean standalone candidate, run bounded checks on its actual bytes, document faults on disposable copies and hand off a separate build to a fresh tester.

## 6. Validation and acceptance

Keep a single through-walk scenario, run again on packaged bytes, with device variants. Advance browser frame timestamps at fixed input intervals for repeatable travel. Pass no hidden player state to the app. Sample screenshots and mixer output, use real input events, and record native-speed emulation separately. Include one unavailable-graphics case. Keep the cap at three cases per requirement before device multiplication, including the isolated audio, selection and controller checks.

The fault pass will start from an exported copy outside the project. Look for failures in the visible moving street, camera travel, gesture response, sound at the output, item image and turning, pause/reset, startup guidance and portable loading. Use stage-specific checks to attribute failures. Preserve an unchanged green baseline. The full gate must finish within ten minutes.

Run `npm run task -- T06` and require exit 0. Traverse both ways and open each inspection on the production file. Test pause, blur, reset, sound and graphics failure on desktop and emulated mobile layouts. Inspect visual and audible evidence per §6. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Build into ignored output and retest the same bytes. Do not patch the emitted file. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [x] 2026-12-16 · Reconciled with the current design, dependencies, inputs and shared contracts.
- [x] 15:40 UTC · Module gate passed. Begin M1 assembly. Milestone deadline 16:10 UTC. Check-only work capped at 15 minutes and half of product time.
- [x] 15:43 UTC · M1. Type checking and build succeeded. File URL opened offline at 1344 × 756, 412 × 850, 915 × 412 and 1180 × 820. The first mobile hint overlapped the thumb pad. Move it to the top. Check the phone again at higher pixel ratio. 60 native frame intervals sampled per layout after entry, medians 7.8–8.0 ms on the desktop GPU. This short stationary sample uses pixel ratio 1.
- [x] 15:47 UTC · Production route, visible rotation and restored positions, actual rendered Web Audio output, simultaneous gestures and no-WebGL help passed. Recheck changes on an exported copy before review.
- [ ] M1 and M2 after approval and dependencies.

## 9. Surprises and discoveries

15:45 UTC · After a swipe the prompt received pointerdown, pointerup and touchend, with no compatibility click even 380 ms later. Waiting for the compositor didn't change it. One product repair, bind deliberate touch releases directly and suppress their compatibility click. The original after-swipe repro then passed on all three touch sizes. The hint no longer covers the thumb pad.

## 10. Decision log

2026-12-16 · Keep one owner for state changes to avoid conflicting focus and sound.

2026-12-16 · The illuminated gate is the title. Use T02 option1 on desktop and option4 on tall screens. The street occupies the whole canvas. A slim illustrated control legend, an unmistakable entry button and a sound toggle leave the gate readable. On touch devices substitute gestures. Walking keeps the centre clear and reveals prompts in range. Support drag even when the headless browser denies locking.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Pending approval and execution.
