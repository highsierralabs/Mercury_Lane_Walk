---
id: T01-conversion
title: Market geometry and motion
status: ready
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
- [ ] M1 and M2 after approval and dependencies.

## 9. Surprises and discoveries

The probe required original material IDs for evaluated meshes. See the design trial.

## 10. Decision log

2026-12-16 · Reuse evaluated Blender geometry because the supplied signs include curves and fonts.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Pending approval and execution.
