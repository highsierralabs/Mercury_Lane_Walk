---
id: T01-conversion
title: Market geometry and motion
status: done
depends_on: [T00]
owns: [conversion/**, assets/market/**, tests/conversion/**]
reads: [architecture.md, AGENTS.md, src/contracts/**]
updated: 2026-12-16
---

# T01 · Market geometry and motion

## 1. Purpose

Retain the identity, scale, motion and detail of the released Mercury Lane set.

## 2. Context and orientation

Read the design and AGENTS.md. Read the sibling delivery/Mercury Lane.blend with auto-execution disabled and confirm its index digest. See §2 for the successful quantization trial. The source has animated empties, parented details and shape keys.

## 3. Scope

Write only the owned paths above and this plan. Put disposable work in `.scratch/T01/`. Report any needed shared change to T00. Follow the non-goals in §1.

## 4. Interfaces

Emit the packet defined in src/contracts, including motion, material, light, placement and collision metadata. Record source digest and reproducible commands.

## 5. Plan of work

**M1.** Export the original evaluated geometry including lettering and shop props. Reuse local geometry and avoid a separate draw for every material. Inspect bounds, palette and mirrored faces.

**M2.** Carry gestures and vehicle motion into looping tracks with stable parent transforms. Identify procedural effect replacements explicitly. Supply a compact checked-in asset, inventory and source notice.

## 6. Validation and acceptance

Run `npm run task -- T01` and require exit 0. Decode a fresh export. Compare landmarks, moving parts at multiple times, sign and floor placement and both ends against the original. Confirm no dependency on a live Blender session. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Use a new background process and regenerate into scratch first. Only replace the packet after checking its contents. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [x] 2026-12-16 · Reconciled with the current design, dependencies, inputs and shared contracts.
- [x] 2026-12-16 · Started 15:17 UTC, deadline 16:05 UTC. Confirmed source commit 8eb2d74 and SHA-256 against the delivery index. Check-only work limited to eight minutes and half of product time.
- [x] 2026-12-16 · 15:24 UTC · M1 delivered the first decoded packet to T02 and T03, including placement and palette.
- [x] 2026-12-16 · 15:29 UTC · M2 completed loop baking, provenance, native comparisons, visual inspection and the isolated task check. Approximately nine minutes of product work and three minutes of check-only work. No outstanding processes.

## 9. Surprises and discoveries

The probe required original material IDs for evaluated meshes. See the design trial.

2026-12-16 · The 90-second shot ends before any commuter completes a lap. The retail deck uses stepped zero-scale digits, and eye blinks have periods independent of the body. The source also has nine burner shape keys and 16 car lights beyond the expected rain, steam and projection drivers. A disposable inventory needed a NumPy to JSON scalar conversion, corrected in scratch.

2026-12-16 · The first export caught excessive rounding on the slate paving. Using float64 for the pre-quantization world transform passed the same bound on the first repair. A separate source comparison initially looked for a mesh on the jellyfish's root. Its visible bell uses the child named `FX | pulse`. The corrected comparison ran to completion. No failed product repairs or incidents.

## 10. Decision log

2026-12-16 · Reuse evaluated Blender geometry because the supplied signs include curves and fonts.

2026-12-16 · Keep the actual oval, starting distances and individual gait poses. Fit whole strides to a common 110-second lap so the walkers maintain separation. Close blinks on their own cycles inside the body loop. Share a moving coordinate frame across rigidly linked projection pieces. Preserve the light list and palette at the starting frame. Report lamp and flame treatment to rendering.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

2026-12-16 · [Packet, inventory, source notice and regeneration](../assets/market/README.md). Two new Blender 5.2.2 background processes using factory startup and disabled auto-execution produced identical packets of 16,196,355 bytes. The source digest still matched the delivery index afterward. The source delivery directory had no Git changes.

- A separate Blender read compared all 1,952 parts at frame 1. The triangle ordering and palette names matched on every face. The maximum absolute world-coordinate error was 0.836 mm at the street crossing. The gate M was within 0.005 mm and the club within 0.10 mm. The slate walk covers y = 0 to 64 m.
- At frames 1, 25 and 49, the ladle, diner's sticks, W3 shopper's head, first crossing speaker's head and taxi coachwork matched the source matrices within 0.000001 per component. Rephasing yields small differences on walkers and projections. The first commuter's head was within 1 cm at these instants. All eight walkers cover the route and pass the same step bound at the seam as elsewhere. The 24 car and wheelset tracks each had one large horizontal reset.
- Inspected T02's real-packet hero, wok, club and reverse captures. The moth and dot lettering, taxi, chef's grip, queue, club sun, counters and opposite curb were visible. The gate lettering reads backward from the rear through the glass, as expected for the source's single sign.
- The same packet case passed through `node tests/conversion/market.test.mjs .scratch/T01/lane.gz` and `npm run task -- T01` (exit 0). No disposable output faults here. Integration owns user-input, device and release scenarios.

Limitations reported to T02 and the orchestrator include frame-1 lamp and burner state, retimed loops, and procedural replacement of rain, ripples and vapor. No physical phone, live Blender session or integrated release was used.
