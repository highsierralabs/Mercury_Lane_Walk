---
id: T07-polish
title: Exclusive visual and interaction polish
status: done
depends_on: [T06]
owns: []
reads: [architecture.md, AGENTS.md, src/contracts/**]
updated: 2026-12-16
---

# T07 · Exclusive visual and interaction polish

## 1. Purpose

Resolve the most distracting issues in the actual walkthrough before review.

## 2. Context and orientation

Read the design and AGENTS.md. Start after the stranger’s pass. Keep the list here from first picture. The unlit trial showed flat paving, weak depth and overly bright rain. Reassess all three in production.

## 3. Scope

Exclusive window only. Put disposable work in `.scratch/T07/`. Report any needed shared change to T00. Follow the non-goals in §1.

## 4. Interfaces

No permanent path ownership except this plan. During the exclusive window tune presentation, defaults, lighting, drawing and wording in existing modules only. No changes to contracts, promises, formulas or check thresholds.

## 5. Plan of work

**M1.** Record the start and deadline. Gather before images at desktop and phone sizes, add newcomer findings and address the weakest state first. Inspect arrival and the first minute next.

**M2.** Check deep views, controls, stops and close-ups. Record each change with evidence. Preserve before and after captures. Use the 45-minute floor and 90-minute deadline, ending early only if the list and new inspection yield nothing actionable.

## 6. Validation and acceptance

Run `npm run check`. Run the full gate. Compare both sizes, identify the weakest remaining state and explain any item left for judgment or another owner. Give the finished candidate to review. Record observations and gaps under §12. Follow §6 of the design for the limits of human and device checks.

## 7. Idempotence and recovery

Keep the initial captures and exact settings. Undo only the current trial if it worsens the view. Stop after two failed repairs to one behavior and report.

## 8. Progress

- [x] 2026-12-16 · Scope and ownership drafted before implementation.
- [x] 2026-12-16 · Reconciled with the current design, dependencies, inputs and shared contracts.
- [x] 2026-12-16 · Exclusive work began 16:02:35 UTC following integration and independent playtest. Floor 16:47:35 UTC, deadline 17:32:35 UTC. End sooner only if the list and fresh inspection are exhausted. Each gate has a separate ten-minute deadline.
- [x] M1 and M2 after approval and dependencies.
- [x] 15:23 · In the initial renderer's lane and gate studies the street reads well but glare on the sign can obscure thin letters. Inspect the mobile gate at final scale with the menu in place. Look for wet paving shimmer and dark faces along the queue.
- [x] 15:25 · Compare reverse sign, passing people, car shadow placement, club approach and the motion of steam on the integrated view. The transparent one-sided gate reads backwards from inside. Assess it in context.

- [x] 15:49 · Inspect the live title at wide and tall aspects, including the gate's legibility while the hologram is at its brightest. Compare the right side of the portrait entrance and the phone pad during first use. The original bottom hint collided with the pad, now it sits at the top.
- [x] 15:49 · The head-on route may pass outside the 3.1 m reach. Try a minimal clue for curious walkers and test the approach on both input types. Preserve model and selection contracts. Inspect obstructions and how the interface reads when the camera is very near the shutter, stall or a passing umbrella.
- [x] 15:49 · Check the live exhibits for visible front, reverse and spine, phone landscape scale, and the shortest pause layout. Compare the palette and thumb clearance of the walk, pause, prompt and menu.

- [x] 15:53 · Playtester identified confusing internal codes in the viewer. The set's retail shop table pairs E1 with A 02, W3 with B 07 and E4 with V 09. The models have the public tags. Display those instead of the layout keys.
- [x] 15:53 · Tester saw light between the two tapes stacked on the VCR at Last Rewind, right of the TV. I confirmed the image and set construction. The tapes sit on tiny projecting spindle caps. Try a subtle visual support, shadow or case spacer to ground them if possible without changing the source conversion. Keep the actual set read-only.

- [x] 16:01 · The newcomer's weakest state was mobile arrival. Instructions repeat the look gesture while omitting inspection until pause. Keep a clear single CTA. Explain the counter action once, use restrained in-world or edge hints for the actual stations on a centre-line walk, reveal the right stall and keep off the pad. No extra objective, progress system or purchase.
- [x] 16:01 · On the return from Umbra, walking alongside the drain between Fin & Fire and the queue stopped the tester. They backed out to the centre successfully. Check .scratch/T07/angle.png and floor.png. The W7 shopper at (−2.73,59.35) and the third queue spot (−1.74,59.58) sit 1.016 m apart including both figures. Allow sliding or make blockage read naturally. Preserve the centre route and solid people. Try visually grounding them. Report any movement changes that need the owning module.
- [x] 16:01 · The reverse gate is visible in .scratch/T07/gateback.png. A one-sided sign reading backwards is physically plausible but the production capture invites a deliberate treatment. Inspect close side fins at the club and the reverse road view.

- [x] 16:02 · The first umbrella crossed much of the phone screen (forward1.png). Check it over time. Keep moving people grounded. Phone radio markings were tiny. Improve use of stage area without clipping the antenna, including at narrow widths.

- [x] 16:11 UTC · M1. Rebuilt 24,256,223 baseline bytes matching the integrated hash. Preserved the original desktop and phone captures, then walked the production file offline using touch at 320, 412 and 740 px and mouse and keys at 1280 px. Compared the brightest wing and letter combinations and the return angle. Checked the first canopy pass again at 412, 845 and 1280 px. Production visual studies use the same frame control and input routing as the integrated walk with scratch output redirected to T07.
- [x] 16:28 UTC · M2. Compared all three exhibits at 320, 412, 640, 915 and 1280 px. Rechecked the VCR stack, Umbra line, front and reverse drain approaches, open centre route, wok and steam, club shutters and projection at 412 and 1280 px. Continuing with wet paving, traffic, immediate entry and the shortest touch layouts.
- [x] 16:36 UTC · Inspected the taxi from the curb, the first commuter crossing at 300 ms intervals, short walking steps across wet pavement and the projection at two phases 1.18 seconds apart. Compared short, square and landscape touch views including 568 × 280, 720 × 720 and 950 × 640. Inspected portrait views including 360 × 800 and 768 × 1024. Opened the production file offline without time control, walked up to the first counter, turned, inspected, closed, paused and returned to the entrance on desktop and touch.
- [x] 16:36:48–16:38:46 UTC · Captured 318 matched final views before the 16:46:48 UTC deadline. Reviewed the final arrivals, main states, counter and motion sequences, both approaches to the queue and close shutter views.
- [x] 16:39:05–16:39:32 UTC · `npm run task -- T07` passed in 26.6 s before its 16:49:05 UTC deadline. This runs the production build and walk. There are no separate polish logic tests.
- [x] 16:39:48–16:40:26 UTC · `npm run check` passed in 37.7 s before its 16:49:48 UTC deadline. No changes to cases or thresholds. At 16:40:34 UTC the list was exhausted and fresh inspection yielded no further actionable change, 37 min 59 s into the first pass. Reported the result under the early exhaustion rule.

## 9. Surprises and discoveries

The global italic separator style put horizontal margins on the pad's thumb, making its circle into an oval. Scoped the separator to overlay text. At the centre of the first shop the new straight-ahead cue originally crossed the neon lettering. Moved it to the top margin in portrait, ceding that space to the initial touch tip, and suppressed the cue while looking above the stalls or down at the pavement.

The lowest fabric on the first umbrella passes just above the 1.65 m viewpoint. On the straight approach its luminous edging crossed much of the screen. The source mesh has a bare section of shaft above a separate grip. Drawing that shaft 15 cm longer lifts the original canopy and ribs without moving the hand. In the same eight close frames the centre of the lane now stays visible. The original collision response slid the visitor around this group from x = 0 at y = 9 to x = −0.46 by y = 10.91 and onward to y = 12.51.

The high tip that works in portrait covered the Shortwave sign on square and wide screens. There is enough room next to the pad in those layouts to put the tip and the straight-ahead label at the bottom. The short landscape stage had a dangling slash when the shop name wrapped.

At the drain the two standing figures leave the edges of the phone frame at contact. Their collision areas for a visitor overlap. A bright strip of unshaded metal between the figures made the space look walkable. The return approach stopped at (−2.31,59.79), the other direction at (−2.16,59.14). Backing up toward the club and stepping sideways opened the centre route. At the tape stack the upper case began at height 1.701 m and even the tallest cap below it reached only 1.693 m.

## 10. Decision log

2026-12-16 · Work alone so each before and after comparison has a known cause.

2026-12-16 · The mobile guide names the pad and the swipe, then the first walking tip explains inspection. A single non-interactive stock name and arrow at the nearest relevant edge uses the existing three station positions. In reach, the real button takes its place. The 3.1 m selection distance, view test, controls and player's pose are unchanged. At y = 3.08 the phone shows Pocket radio on the right, at x = 1.80 and y = 7 the button opens the radio. The display codes now match the public A 02, B 07 and V 09 marks on the objects.

2026-12-16 · Widen the vertical field on portrait layouts from 78° to 88° to bring Shortwave into the first walking frame. Reframe the tall arrival to preserve the moth and title. Lower only the gate lettering's emission and scanline opacity, give it a solid dark backing and turn a copy of its original lettering and trim toward the market. The view from the lane now reads correctly instead of showing the reversed outside face. No change to the source or packet. Compare `.scratch/T07/before/` with `discovery/` for the entry and `lighting/` for the crossing, including `412-early-neon`, `845-umbrella-3` and `1280-return-angle`.

2026-12-16 · Use the radio's portrait proportions to frame its bounding sphere. The radio fills roughly 500 px of height on the 412 px phone with the antenna visible. On short landscape screens, separate identification and the object note to either side of a taller central display. At 915 × 412 the canvas grows from 294 to 396 px high. Compare `before/` to `gallery/` for `412-radio-face`, the 320 px reverse and 640 and 915 px spine studies.

2026-12-16 · Set a recessed rubber spacer between the tapes. Draw a two-sided lit queue marker on a slim post between the standing guests at (−2.235,59.465). These small details use existing finishes and one merged static batch. Preserve all routes and collision geometry. Sampled cast vertices at marker height cleared its 0.124 m radius, the nearest at 0.257 m. See `details/412-case`, `1280-case-side`, `412-return-aisle`, `412-return-drain`, `412-back-out` and `1280-north-approach`.

2026-12-16 · Carry soft contact shadows onto the drain, widen them under shoes and use reflected club light to lift the faces in line. Keep the eight lamps per cell. Give the canopy fabric depth so the rain no longer shows through it. At arm's length, stamp recessed slots and a brushed lip into the violet shutter shading at its actual 110 mm pitch. Compare `details/412-west-fin` to `slats/412-west-fin`. The wok emits rising steam with a moving hand behind it in `details/1280-wok` and `1280-wok-steam` taken 1.04 seconds apart.

2026-12-16 · Use the ground area per pixel to fade the finest grit and soften the smallest ripples. Strong reflected signs read more clearly in the distance while nearby puddles and rain rings remain distinct. Compare `before/1280-wet-middle` with `ground/1280-wet-middle`. Kept vehicle and commuter timing. At the curb the moving shadow tracks the tires and the headlight pools travel with the car. The crossing commuter clears the centre soon after entry.

2026-12-16 · Keep the narrow portrait Inspect button beside the pad. On square and landscape screens at least 560 px wide, put the hint below the merchandise in place of the straight-ahead label while the hint is visible. Short landscape stages use separate lines for shop and code at widths up to 700 px. See `scale/568-look-right` against `guides/568-look-right`, `guides/568-front`, `scale/568-stop` and the ordinary-clock sequence in `native/`.

## 11. Contract change requests

None.

## 12. Outcomes and retrospective

The offline production study used fresh Chromium profiles. Both 412 × 850 emulated touch and 1280 × 720 desktop reported ANGLE D3D11 on the GeForce RTX 4070 SUPER. On the ordinary animation clock, both paths reached the radio without precise aiming and the inspection button took the place of the side label. Closing, pausing and resetting worked in sequence. This was a desktop run. Physical Android file opening, memory, performance and touch feel remain unverified, as does speaker balance. Release packaging and the live site are T08 work.

Named before and after PNGs are under `.scratch/T07/before/` and `.scratch/T07/after/`. At both `412-` and `1280-`, compare `opening`, `start`, `approach`, `closer`, `stop`, `radio-face`, `board-rear`, `tape-spine`, `umbrella-3`, `case-side`, `queue`, `west-fin`, `return-aisle`, `return-drain`, `return-angle`, `traffic-pass` and `wet-middle`. The ordinary-clock walk is under `.scratch/T07/native/` and includes `shop`, `stock`, `face` and `reset`.

The weakest remaining view is the very short landscape radio rear. Its decorative frequency ranges are still tiny at 568 × 280 and 640 × 320. The receiver already uses nearly the full available height while turning with its antenna intact. Kept the framing and legible shop code, object description and controls. In the closest portrait views a large storefront can extend beyond the screen. Stepping back reveals it.

The full gate passed ownership, type checks, all eight tests, the offline opening, desktop walk and three inspections, return route, interruptions, sampled audio, emulated touch at 412 × 850, 915 × 412 and 1180 × 820, and disabled-graphics guidance. The resulting `dist/index.html` matched the inspected build at 24,262,129 bytes, SHA-256 `d61b08af62636fa0d45d65db463557bcd9efea33abc9fe6f7cf78fd28a704250`. The checks measure audio signal, without a speaker listening assessment. No incidents, failed product repairs, deferred defects or contract changes. Browser contexts closed and no scoped check or browser processes remained.
