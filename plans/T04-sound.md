---
id: T04-sound
title: Five-source market sound
status: done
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
- [x] 2026-12-16 15:18 UTC · Started after T00. Read the contracts, source recording manifest and ownership rules. Target handoff by 15:50 UTC.
- [x] 2026-12-16 15:21 UTC · M1. Matched source SHA-256 hashes. Prepared 1,510,464 bytes of Ogg Opus. Measured decoded levels and inspected Chromium seams.
- [x] 2026-12-16 15:26 UTC · M2. Implemented the gesture-started mixer and accepted the T04 check. Rebuilding from the recordings produced identical hashes. The final browser check averages six short windows at each location to reduce sensitivity to individual transients.

- [x] 2026-12-16 · Discovery items 4 and 5. Without cancelAndHoldAtTime the compiled walk was silent. Fall back to cancelScheduledValues and a held current level, then ramp. Sound and mute passed in the same simulated browser. A valid all-MP3 copy failed the original test on missing rain.ogg. The shared resolver corrected this. That disposable mixer check passed in 6 s. All shipped files remain Ogg Opus.

## 9. Surprises and discoveries

2026-12-16 · Chromium at both 44.1 and 48 kHz decoded every loop with no leading or trailing zero frames. The compressed club and traffic loops had small seam steps larger than their typical sample-to-sample changes. Smooth these residuals on decode.

## 10. Decision log

2026-12-16 · Mix separate recordings because a fixed film mix cannot follow the player.

2026-12-16 · Bass onset spacing indicated 114 bpm. Cut a whole 16 bars, crossfade before the kick and use different periods for the field recordings. Keep diffuse rain and voices in stereo, then place the three directional sources in the listener's frame. Kitchen coordinates supplied by the orchestrator from the set layout.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

2026-12-16 · M1. FFmpeg 9 decoded the five new files, 23.600 to 43.800 s. Whole-loop RMS was −19.3 to −19.0 dBFS, maximum peak −0.9 dBFS. Adjacent 100 ms windows across each seam differed by at most 2.3 dB. These are signal measurements. Human listening and physical speakers remain unverified.

2026-12-16 · M2. `npm run task -- T04` passed in 7.1 s, one R4 case, after passing in 6.7 s with the earlier single-window meter. Offline Chromium ran in an isolated touch-enabled 412 × 869 profile. The probe reported ANGLE D3D11 on the RTX 4070 SUPER. There was no AudioContext before the tap. All loaded loop endpoints matched after smoothing. The final run measured these RMS amplitudes from the connected Web Audio graph.

| Stop | Output | Rain | Crowd | Wok | Traffic | Music | Muted output |
|---|---|---|---|---|---|---|---|
| Curb | .0374 | .0191 | .0116 | .0010 | .0353 | .0007 | 0 |
| W2 | .0410 | .0160 | .0216 | .0358 | .0083 | .0015 | 0 |
| Club | .0649 | .0175 | .0136 | .0020 | .0006 | .0685 | 0 |

Turning at W2 changed left/right cooking from .0552/.0164 to .0158/.0529. Pause produced zero and suspended the context. The next tap restored output (.0479) with one context and five source starts across both gestures. The isolated check does not establish integrated controls, physical Android playback, perceived balance or subjective seam quality. Integration can use the same passive analyser taps on the production page.

2026-12-16 · Work ran approximately 15:18–15:26 UTC, including about two minutes of check-only work. Closed the isolated browser contexts. No failed repairs, incidents or contract changes. Credits and reproduction instructions are in [audio/README.md](../audio/README.md).
