# Mercury Lane Walk

Walk through the original Mercury Lane night market at eye level. Step past the dumpling counter, turn toward a radio merchant, pick up a tape for a closer look, and follow the bass to the doors of Umbra.

Status: approved by the operator, 2026-12-16, tag mercury-lane-walk-design-2 (DC-01)

[O] observed locally · [N] neighbouring project guidance · [W] linked documentation · [I] intended or inferred. Design choices and targets are [I] until verified.

## 1. Overview

### What the user gets

- **A walkable night market.** Open the local release in a browser, enter at the curb and choose your own route in either direction. No installation for the player.
- **A living street.** The view opens on an animated scene. An unobtrusive entry control starts the walk and enables sound. Inspect a few discoveries, or ignore them and keep walking.
- **A playable GitHub Pages site, public source and a portable copy.** Includes a guide, credits and the tools to reproduce the release.

### Requirements

| ID | What must work |
|---|---|
| R1 | Explore the supplied Mercury Lane set in continuous first person, from the street entrance past both rows of food, electronics and VHS stalls to Umbra and back. Look up, down and behind, stop anywhere along the route and approach the counters. |
| R2 | Walk and look simultaneously with desktop keyboard and mouse or with two fingers on Android phone and tablet layouts. Solid counters, fixed crowds, walls, the curb and closed club keep the player in the public aisle. Sliding past an obstacle must remain possible. |
| R3 | Retain the wet neon night, warm stalls, dark towers, moth gate and violet club. Rain falls, holograms move, people cook, browse or walk, and traffic passes. The scene keeps moving when the player stands still. |
| R4 | Hear rain and people, nearby cooking, traffic at the entrance and muffled music at the club. Perspective changes on the walk. The player can mute and restore sound. |
| R5 | Optionally inspect a radio at Shortwave, a board at Patch Bay and a VHS cassette at Last Rewind. A nearby prompt leads to a rotatable 3D close-up. Closing it returns to the same place and direction. |
| R6 | Enter, pause, resume and reset to the entrance on both control schemes. Interrupting a gesture or losing focus must not leave movement stuck. Report graphics startup failure with usable guidance. |
| R7 | Deliver a self-contained browser app with desktop and Android opening instructions, source, credits, local milestones and tagged releases in the verified public repository linked to its live site. Publish the playable app on the operator’s github.io and verify it online. |

### Non-goals and gaps

The playable area ends at the curb and club doors. No crossing into traffic, interiors, purchases, inventory, missions, accounts, multiplayer or hosting beyond the requested GitHub Pages app. No separate native binary. Adapt only the offered market and its assets. No other project content, paid service or new project license. Free-moving passers-by are scenery, with soft avoidance where practical. This is a walk among people, not a pedestrian physics simulation.

Real-time lighting and repeating gestures are interpretations of the film. No frame-for-frame Cycles match. Test Android-sized and touch-enabled layouts on desktop Chromium. Physical Android file handling, memory, thermal limits, touch feel and speaker balance remain unverified. No performance promise for a particular handset.

## 2. Tech stack

| Tool | Observed pin | Reason |
|---|---|---|
| TypeScript and esbuild | 5.9.3 and 0.28.2 | Checked interfaces and a classic script bundle that opens from disk |
| Three.js and WebGL2 | three and @types/three 0.187.0 | Real mesh geometry, perspective and custom shading on the same canvas |
| Web Audio | Built into Chromium | Gesture-started loop mixing tied to the listener |
| Blender with Python and FFmpeg | 5.2.2 LTS and FFmpeg 9.0.2 | Convert the offered set offline and prepare short loops from the five supplied recordings |
| Node and npm | 24.14.1 and 11.11.0 | Local packaging, checks and ownership |
| Playwright, Chromium and pngjs | 1.64.1, revision 1248 (156.0.8078.4), 7.0.0 | Exercise real inputs and capture the presented page |

### Trial before approval

[O] The supplied scene digest matched its delivery index. In a disposable background process with script auto-execution disabled, Blender found 268 materials, 162 lights and 775 actions. Sixty two-frame steps took 1.09 seconds. Between frames 1 and 121, 1,168 non-camera world transforms changed. The geometry is usable, but a generic interchange export would lose procedural pixel materials, steam and wet reflections. The first scratch export compared evaluated materials with original IDs and failed. Looking up the original ID resolved that mismatch.

[O] Ran `blender.exe -b --factory-startup --disable-autoexec "../Cyberpunk_alleyway_market/delivery/Mercury Lane.blend" --python-exit-code 1 -P .scratch/probe.py`. At frame 499 the probe evaluated meshes, fonts and curves, quantized each object's world coordinates to 16 bits per axis, and packed indices and palette IDs. It printed `TRIAL 2167 meshes 1241890 verts 1977334 triangles 23339356 raw 11121429 gzip 1.64 s`. No source save.

[O] `node .scratch/proof.mjs` bundled a basic unlit single-frame test into a 15,381,359-byte HTML file. Opened directly in GPU Chromium, the renderer reported 1,977,334 triangles. At 1280×720 and touch-enabled 412×869 it recorded first render submissions at 803 and 558 ms, with median animation-frame gaps of 7.1 and 7.3 ms over 37 intervals. Both used the same RTX 4070 SUPER via D3D11. The screenshots showed continuous stalls, readable signs, shoppers and a clear pavement route. This small moving-camera trial proves local geometry transport and framing only. It omits live motion, shading, sound and the cost of a physical phone. Scratch probes are outside the release.

## 3. System design

Offline preparation reads the released Blender scene and recording files from the sibling market, never its scratch area. It produces compact geometry, motion, landmarks and loop data that are checked in with provenance. The app build uses those prepared inputs alone. A player opens the exported HTML locally or on GitHub Pages. No backend or runtime asset fetch. Only the release and required notices go on the public site.

The entry point owns a single clock and state machine for arrival, exploration, inspection, pause and failure. It routes user intent through a controller that advances the grounded pose against simplified collision shapes. The same pose drives the camera, proximity prompts and audio mix. The renderer consumes the scene packet and time. Inspection draws a detailed matching object on a separate stage. The HUD reads state and emits intent. Feature modules share foundation contracts and do not import sibling implementations. Only integration composes them.

The live view should fill the window. Frame the moth sign and the street as an establishing view on arrival, then put the player just inside the street edge facing down the aisle. Give the market a distinct title treatment and a single obvious entry action. Keep the walking view clear of menus. Draw touch controls in thumb reach, away from the centre and browser cutouts. Give a legible prompt only at a relevant counter. A close-up should reveal details such as the two reels in a VHS shell.

## 4. Contracts

T00 owns `src/contracts/`, including scene packet, coordinate, controller, inspection, audio and state interfaces with fixture data. Use the set's metre coordinates (+Y from the street to Umbra, Z up), yaw and pitch in radians and time in seconds. Geometry carries local positions, triangle indices, surface palette, group transforms and motion references. The packet also identifies lights and obstacles. Keep version and length checks at the decode boundary. Audio is keyed by five source roles. Freeze the contracts at T00, then request changes through its owner. Use the supplied market at commit `8eb2d74` as a read-only reference.

## 5. Quality and budgets

[I] Start with a 1.65 m eye height, about 2 m/s and no forced head bob. Aim for smooth 60 Hz on this workstation and a lighter device profile with reduced internal resolution, distance detail and reflection cost. Use spatial batches, local lights or baked shading, restrained bloom, steam and broken reflections. Try to stay under 35 MB for the portable file. Favor readable stall names, natural scale and motion without abrupt resets over raw object count. No frame-rate claim from emulation.

## 6. Verification

The following is the acceptance plan. Commands are planned until T00. Use production bytes and throwaway browser profiles under ignored scratch. Direct inspection complements automation. A test hook can explain what was intended, but cannot establish what was visible or audible.

| ID | Evidence and failure cases |
|---|---|
| R1 | Traverse both directions with real input, compare the rendered gateway, intermediate shop fronts and club against the set. Inspect close and reverse views for missing surfaces, gaps or a camera on rails. |
| R2 | Playwright keyboard, mouse and concurrent touch with reversal and release. Try to walk into fixed geometry, follow a wall and leave it. Inspect desktop, phone portrait and tablet landscape views. |
| R3 | Compare timed production captures from a parked view and inspect motion sequences at the crossing, cook, crowd and projection. Reject flat placeholder scenery, missing motion categories or light that obscures the route. |
| R4 | Sample rendered audio after a user gesture at street, kitchen and club. Compare contributions at the mixer and examine mute and resume output. This shows signal and perspective, not perceived balance. |
| R5 | Approach each counter in the walk, open and rotate its recognizable item, close and verify the view and position. Check absent interaction away from the stalls. |
| R6 | Pause, resume, reset, interrupt input mid-walk and try another gesture. Disable 3D APIs to check the failure screen. Inspect touch reach and overlap in both orientations. |
| R7 | Open the packaged file locally with network blocked, compare to a clean build, check media and document references, check tags and public visibility. Open the public github.io URL and play the deployed build. A fresh tester uses a separate production copy. |

Run `node scripts/plans-check.mjs --unowned` until T00. Then `npm run check` gates ownership, compilation, tests and available production smoke checks. At integration require the complete app. Run `npm run verify:release` separately on the shipped file for desktop and emulated phone and tablet controls, picture, audio, packaging and documentation. Record actual cases, exceptions and observed limits. Check the remote after delivery.

Full budget per the skill. Up to three cases per requirement before device multiplication, plus a failing repro per repair. Gate under ten minutes. On disposable copies exercise faults in player-visible output paths, one each up to twelve, and record any inspection-only gaps. Check-only work stays within half of product work. Set a deadline before each long check. Use one independent playtest, then exclusive polish with a 45-minute floor and 90-minute deadline under the skill’s exhaustion rule, then review. Stop to reconsider after two failed repairs to the same behavior.

## 7. What is agreed

Approved by the operator on 2026-12-16 (tag `mercury-lane-walk-design-2`, DC-01). Only the operator can change these rows. Record other adjustments in §9 or in the owning plan.

| ID | Agreed | Where |
|---|---|---|
| A1 | Deliver R1–R7, including the original market, free movement, collision, pause and reset. | §1 |
| A2 | Keep the animated night, location-based sound and three optional rotatable merchandise close-ups. | §1 |
| A3 | Use a self-contained TypeScript browser app with Three.js/WebGL2 and Web Audio for desktop and Android touch. | §§2–3 |
| A4 | Convert the set offline. One player pose drives the view, interactions and sound. | §§3–4 |
| A5 | Stay in the public aisle. No interiors, shopping, missions, accounts, other hosting or paid services. | §1 |
| A6 | Test desktop and emulated phone and tablet here. Physical Android performance and speaker balance remain unverified. | §6 |
| A7 | Use full mode, parallel Codex workers, independent playtesting and no standing time ceiling. | §§5–8 |
| A8 | Claude Code sends selected design, contracts, code, tests and tooling to Anthropic’s claude-opus-5-5 for one review, confirmation if changed and one blocker-only reserve. | §6 |
| A9 | Leave the source project untouched. Commit locally and push milestones and annotated tags to the public Mercury_Lane_Walk repository. Publish the playable release on its GitHub Pages site and link it from the repository. | §1 |

## 8. Task decomposition

| Task | Owns and delivers | Needs |
|---|---|---|
| T00 | Manifests, compiler settings, scripts, contracts and fixtures | — |
| T01 | Conversion tools, compact scene and provenance | T00 |
| T02 | Scene decoder, lighting, weather and animated draw path | T00 |
| T03 | Movement, collision and input | T00 |
| T04 | Sound preparation, loops and live mix | T00 |
| T05 | Inspectable objects and their presentation | T00 |
| T06 | Entry point, visual identity, interface and production scenarios | T01–T05 |
| T07 | Exclusive polish across the integrated app, no path ownership | T06 and fresh playtest |
| T08 | Portable release, showcase, credits and build record | T07 and review |

T00 runs alone. T01–T05 have disjoint paths and shared fixtures. Run parallel work within the available slots, then integrate, playtest, polish, review, repair if needed and release serially.

## 9. Decision log

| ID | Decision and reason |
|---|---|
| D-01 | Build from the actual geometry instead of panoramas. Sideways movement and close inspection require depth. The transfer trial supports a single portable file. |
| D-02 | Use a browser in place of a native engine to serve both input families with one build. Carry the source recordings separately so the mix can follow the listener. |
| D-03 | Choose the radio, board and VHS from stock visible at E1, W3 and E4. Detailed matching models can show their surfaces more clearly than the batched shop meshes. |
| D-04 | Stop at the sidewalk and club threshold to keep the walk inside the finished set. Preserve space around standing customers and avoid trapping players in moving foot traffic. |

| D-05 | 2026-12-16 · The operator ratified design 1 with a GitHub Pages rider. Publish only built output and credits. Prefer a deployment-only source in the private project if eligible. See [GitHub Pages availability](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages). |

| D-06 | 2026-12-16 · DC-01 supersedes the private-source part of D-05. Private Pages returned HTTP 422. The operator chose public source and Pages in the same repository. Scan history before opening it. |

## 10. Open risks

| Risk | Response |
|---|---|
| Full geometry and motion exhaust mobile memory | Share mesh data, group by distance, limit transient buffers and reduce costly offscreen passes. Report actual desktop memory evidence only if measured. |
| Flat colors lose the film’s depth | Inspect against the source with warm counter lighting, reflected signs and wet pavement, especially looking back to the street. |
| Pointer lock denied or touch interrupted | Provide drag look, clear intent on pause or interruption and test recovery. |
| Android file viewers may intercept local HTML | Use the approved GitHub Pages link for Android and document the local alternative. No service configured on the host. |
