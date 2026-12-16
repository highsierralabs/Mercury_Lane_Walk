---
id: T06-integration
title: Arrival and live walkthrough
status: done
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
- [x] 2026-12-16 · 15:51 UTC · M2. 26.3 s task check. Clean production export of 1b143b9 passed the whole gate in 37.2 s. Supplied its exact HTML to the newcomer in a private separate folder. All 12 disposable faults were rejected. About eight minutes from writing scenarios through the last fault, including builds and one product repair.

- [x] 2026-12-16 · Discovery items 1–3. The arrival view drifts. Keep its check, and measure a stationary crossing as the user turns back to the street. A repeated frame failed the change check, real traffic changed 0.149 of samples over 1.46 s. Look at individual activity separately. A fine primary pointer with five simulated touch points originally hid keys, a simulated missing gain method gave silence, and forced graphics loss showed startup advice. The combined reproduction now passes. Show a distinct interruption message and pause until WebGL returns. With the same visit preserved, the before/after view difference was 0.032. The user can reload if the browser never restores the context. Physical hybrid machines and OS background evictions remain untested.

- [x] 2026-12-16 · Confirmation only. The pixel tolerance did not prove exact position. Reuse the passive WebGL probe in the same recovery case. Checked that a reset vector fails, then observed all six components match after restoration at y = 0.88319 m. The app SHA-256 remained 684c5dcc98d8e0ff26ae4ad8ad49e3007ebb85b615d2c1a5b420461144fbd1fe.

## 9. Surprises and discoveries

15:45 UTC · After a swipe the prompt received pointerdown, pointerup and touchend, with no compatibility click even 380 ms later. Waiting for the compositor didn't change it. One product repair, bind deliberate touch releases directly and suppress their compatibility click. The original after-swipe repro then passed on all three touch sizes. The hint no longer covers the thumb pad.

## 10. Decision log

2026-12-16 · Keep one owner for state changes to avoid conflicting focus and sound.

2026-12-16 · The illuminated gate is the title. Use T02 option1 on desktop and option4 on tall screens. The street occupies the whole canvas. A slim illustrated control legend, an unmistakable entry button and a sound toggle leave the gate readable. On touch devices substitute gestures. Walking keeps the centre clear and reveals prompts in range. Support drag even when the headless browser denies locking.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Production file at this milestone was 24,256,223 bytes, SHA-256 7f429ca0a7adb59f4e9bf5f0a9c4a703c6fd781114085b151afacfc63d913caf. The exported build and separate playtest copy matched. Inspected the gateway, live walk, reverse, cook, close club, shutters, pause and all three viewer captures. Rain, a passing shopper, steam and wok movement, traffic, a changing moth display and neon reflections were visible. The gate lettering reads in reverse on its back. See T07. No physical phone or speaker checks.

At desktop size Playwright used keys, drag and buttons, watching served pixels, the view transform reaching WebGL and audio samples from the path to the destination. Visited all counters, checked distinct front/back pictures and restoration after each, reached y = 63.35, returned to the street, blurred mid-key, resumed, reset and checked mouse look. At 412 × 850, 1180 × 820 and 915 × 412 with device scale factor 2, emulated simultaneous touch move/look and cancellation, checked a prompt clear of the pad, rotated the radio, closed and moved again. Graphics disabled showed the guidance. The deterministic route advances frame timestamps at 100 ms or shorter increments. The separate native-rate sample above is the timing evidence.

### Disposable faults

Each variant was based on a clean Git export outside this project. Changed one file at a time. Invoked the entire gate. It stops at the first failed stage. For the four caught before packaging, also built the affected app to ensure the change compiled. No planted faults in the release tree. These are sensitivity checks, not proof of every animation or a substitute for looking at the walk.

| Path | Deliberate fault | Expected check and observed rejection | Limit |
|---|---|---|---|
| R3 visible lighting | Black final shader | Gateway brightness failed | Color quality inspected separately |
| R3 live scene | Present a fixed frame and pose | Parked-view pixel change failed | Individual motion categories inspected |
| R1 first person | Render only the entrance during travel | Camera stayed at −1.12 instead of 7 | Sampled route |
| R2 touch | Ignore held pad axes | Two-finger travel assertion failed | Emulated contacts |
| R2 boundary | Move door limit outside club | Movement reached 69.41 instead of 63.35 | Simplified obstacles |
| R4 final mix | Zero master level | Sampled output failed while source channels played | No listening judgment |
| R5 merchandise | Hide object on viewer stage | No pixel change in rotated radio | Recognition requires inspection |
| R5 turning | Ignore exhibit drag | Isolated front/back comparison failed | Does not judge sensitivity |
| R6 pause | Hide Resume in CSS | Click timed out on invisible control | Desktop branch first |
| R6 failure | Remove WebGL 2 from guidance | Disabled graphics text assertion failed | Does not fix graphics settings |
| R7 delivery | Mislabel inline packet | App built but entry never became visible | No hosted network fault simulated |
| R6 pointer exit | Drop loss notification | Lock lifecycle expected one loss, observed zero | Controlled DOM events only |

Together with the isolated cases this is one parameterized walk with desktop and touch device variants, one disabled-graphics case, the isolated mixer, exhibit and lock checks, underlying pure logic and the transport smoke. The same walk runs at release. No requirement exceeds three user cases before device multiplication.
