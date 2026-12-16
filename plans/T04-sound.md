---
id: T04-sound
title: Five-source market sound
status: ready
depends_on: [T00]
owns: [src/sound/**, audio/**, assets/sound/**, tests/sound/**]
reads: [architecture.md, AGENTS.md, src/contracts/**]
updated: 2026-12-16
---

# T04 · Five-source market sound

## 1. Purpose

Hear the crossing recede, the kitchens come forward and bass grow behind the club doors.

## 2. Context and orientation

Read the design and AGENTS.md. Read only the offered market’s sound/recordings, sources.json and credits. Preserve recording-specific terms. The film master follows a different camera and cannot supply the live mix.

## 3. Scope

Write only the owned paths above and this plan. Put disposable work in `.scratch/T04/`. Report any needed shared change to T00. Follow the non-goals in §1.

## 4. Interfaces

Use the audio interface and role names in src/contracts. Supply short prepared loops, reproducible processing and credits for T08.

## 5. Plan of work

**M1.** Verify the five inputs and prepare compact crossfaded loops with local FFmpeg. Check duration, levels and endpoints.

**M2.** Implement gesture-unlocked Web Audio with listener-relative pans, fades, mute, pause and recovery. Avoid multiplying sources on resume.

## 6. Validation and acceptance

Run `npm run task -- T04` and require exit 0. Observe audio signal from the actual mix at the curb, kitchen and club, with and without mute. Confirm no sound before entry. Separate numerical evidence from a human listening trial. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Regenerate derived audio from the verified recordings into scratch. Keep the last decodable set until replacements pass. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [x] 2026-12-16 · Reconciled with the current design, dependencies, inputs and shared contracts.
- [ ] M1 and M2 after approval and dependencies.

## 9. Surprises and discoveries

None yet.

## 10. Decision log

2026-12-16 · Mix separate recordings because a fixed film mix cannot follow the player.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

Pending approval and execution.
