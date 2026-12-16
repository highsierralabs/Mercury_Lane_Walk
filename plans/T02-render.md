---
id: T02-render
title: Street lighting and rendering
status: done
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
- [x] 15:23 UTC · M1. Fixture shader and real geometry exercised. Classified source parts by material and region with a bounded lamp table. GPU preview shows wet pavement, copper and cyan spill, labels and visible faces.
- [x] 15:25 UTC · M2. Full packet rendered at street, gate, tape shop, wok and club. Inspected portrait and landscape. Exposed two issues for polish, sign glare and transparent reversed lettering.
- [x] 15:29 UTC · npm run task -- T02 passed type checking. The isolated rendering fixture used the actual converted packet. Measured a median 8 ms animation-frame interval in one 25-interval moving-camera sample on this desktop GPU. No automated visual quality inference.

- [x] 2026-12-16 · During recovery verification I saw the camera inside a turning pedestrian. Sampled replay at five entrance offsets failed with minimum distance 0.125 m. Anticipate the bend by looking ahead along the track, ease by radial distance, and keep the whole rig at least 0.55 m away for ordinary camera crossings. Same replay passed on the first repair. Inspected the rendered entrance before and after restore. Moving people remain scenery.

## 9. Surprises and discoveries

2026-12-16 · The original scene's one-sided entrance wordmark reads in reverse from the market. This is visible through the glass in the source layout. The first type check required an explicit batch array type. Source lamps belonging to a vehicle do not stay put, so bind headlight pools and shadowing to coachwork positions.

## 10. Decision log

2026-12-16 · Use real-time shading to retain parallax and arbitrary views.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

The real geometry, wet reflected signs, car lights, airborne projections and steam were visible in Chromium. Inspected 1344×756 and 412×850 views under .scratch/T02. hot1 and hot2 at 2.00 and 3.37 seconds showed the wok gesture move, fire and steam shift. Camera looked back to the crossing and up to the cabling. A lower resolution reflection, less distant detail and fewer raindrops reduce the touch profile's work. No physical Android GPU test. Renderer lighting uses a local subset of area lights, with procedural burner flicker, moving beam pools and soft contact shading. No promise of replica Cycles shadows or perfect moving-person avoidance.
