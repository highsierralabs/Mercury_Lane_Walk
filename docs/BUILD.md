# Building and checking Mercury Lane Walk

[Play in your browser](https://highsierralabs.github.io/Mercury_Lane_Walk/) or see the [controls and gallery](../README.md). The [design](../architecture.md), [working guide](../AGENTS.md), [nine plans](../plans/README.md) and [run log](RUN_LOG.md) record scope, ownership and evidence.

## How it was built

The source is the 64-metre set from [Cyberpunk_alleyway_market](https://github.com/highsierralabs/Cyberpunk_alleyway_market/tree/8eb2d74c31f5e32b4e55a20902214ab9d4436f6b). The conversion kept the layout, counters, 3D lettering and performers. The walk uses a metre scale, a 1.65 m eye height and a walking speed of 2.1 m/s. The same position and heading drive the camera, interaction prompts and sound mix. Sound starts on a user gesture. Nothing needs a development server at playback.

Blender 5.2.2 LTS in background mode produced a compressed packet of 1,952 parts with 757 motion tracks. Repeated conversions matched. The exporter checked all triangles and face materials at the starting frame. The largest measured coordinate difference in that comparison was 0.836 mm. FFmpeg 9.0.2 prepared five Ogg Opus loops. Rebuilding the audio matched the stored hashes here. A normal build uses the prepared assets in this repository. Regeneration requires the original project and the instructions in the [scene inventory](../assets/market/README.md) and [sound notes](../audio/README.md).

The runtime uses Three.js 0.187.0, WebGL 2, Web Audio and the browser’s gzip decompression stream. The build uses Node 24.14.1, npm 11.11.0, TypeScript 5.9.3 and esbuild 0.28.2. The browser checks use Playwright 1.64.1, its Chromium revision 1248 and pngjs 7.0.0. The following commands run from the repository root. Times are approximate on the build workstation.

```powershell
npm ci                           # Install the locked dependencies
npx playwright install chromium  # Only when the matching browser is missing
npm run build                    # Generate dist/index.html in about a second
npm test                         # Module checks, roughly 12 seconds
npm run check                    # Full gate, about 42 seconds
npm run verify:release           # Rebuild and check the package, about 30 seconds
```

The run used cached packages with `npm ci --offline --ignore-scripts --no-audit --no-fund` on a clean export and an existing browser. For a new approved release, copy the gated build with `Copy-Item -LiteralPath dist/index.html -Destination delivery/index.html`, update the release record and run both final checks. The [Pages workflow](../.github/workflows/pages.yml) takes the committed [standalone app](../delivery/index.html) directly, including its notices. It publishes just that file at the project URL.

## What was checked, and what was not

**Release identity.** The rebuilt file, committed package, GitHub download and [public Pages response](https://highsierralabs.github.io/Mercury_Lane_Walk/) matched at 24,263,128 bytes, SHA-256 `684c5dcc98d8e0ff26ae4ad8ad49e3007ebb85b615d2c1a5b420461144fbd1fe`. The [deployment](https://github.com/highsierralabs/Mercury_Lane_Walk/actions/runs/49855490968) passed. I also ran `node tests/app/release.mjs https://highsierralabs.github.io/Mercury_Lane_Walk/` against that HTTPS response, including the round trip and all three touch layouts.

**Full gate.** The ownership checker resolves nine plans and all versioned paths. TypeScript checks the source, then nine tests cover packet transport, the original market inventory, the exhibit renders, simulated pointer lock transitions, movement and contact, the crossing regression and the audio mixer. Chromium opens the actual bundle with networking disabled. The walkthroughs exercise desktop, phone and tablet layouts, a browser without graphics and the compatibility repair case. The separate release command compares every byte with a clean build, exercises the packaged file and resolves local documentation links. Instructions, credits and media are checked separately by reading them.

**Desktop walk.** Browser input reached Shortwave, Patch Bay, Last Rewind and the club, then returned to the crossing. The position in camera uniforms reached y = 63.35 m. The test watched the actual page and WebGL view matrix through each close-up, comparing visible turns, restored views and controls. A held key was interrupted with a synthetic blur. A fine-pointer browser reporting five touch points showed desktop controls. A forced graphics interruption produced recovery advice and a usable resumed view.

**Android layouts.** Emulated Chromium at 412 × 850, 915 × 412 and 1180 × 820 CSS pixels with touch and device scale 2. Browser contacts moved and turned together, cancelled, paused, reset, reached the first shop, opened and turned the radio and closed back into the walk. The gesture test observed the visible prompt and measured its clearance from the pad. A separate newcomer walked the whole route on desktop, tried both phone orientations and resized during play.

**Timing.** The reproducible input tests control animation timestamps, with at most 100 ms per update. For timing, I also measured a walk with the normal browser clock. Each row represents one local run and one hosted run with a fresh browser profile. The entry time ends when the Enter market button is visible. Each run sampled 120 animation-frame intervals during movement after ten warm-up intervals. The short samples use the same Windows workstation, headless Chromium and an RTX 4070 SUPER via ANGLE D3D11. The touch profiles use a mobile Android user agent and device scale 2. The browser reported just the document request on each visit.

| View in CSS pixels | Drawing buffer | Entry from file | Entry on Pages | Median interval, file / Pages | 95th percentile, file / Pages |
|---|---|---:|---:|---:|---:|
| 1440 × 900 desktop | 1440 × 900 | 1.13 s | 3.08 s | 8.0 / 7.9 ms | 8.1 / 8.1 ms |
| 412 × 850 touch | 577 × 1190 | 1.11 s | 2.14 s | 8.0 / 7.8 ms | 8.1 / 8.1 ms |
| 1180 × 820 touch | 1163 × 808 | 1.31 s | 2.10 s | 7.3 / 8.0 ms | 8.1 / 8.1 ms |

These are browser callback intervals. Physical display cadence, sustained mobile performance and other networks may differ.

**Sound.** An analyser tapped the final Web Audio path and the five sources. Traffic dominated near the curb, the cooking pan reversed relative left/right levels after turning and music increased near the club. Pause and mute reached silence. The integrated test also sampled the bundle. Removing one gain-scheduling method in a test context exercised the fallback. No listener or physical speaker trial.

**Deliberate faults.** A clean export passed before the [12 broken copies](../plans/T06-integration.md#disposable-faults). All 12 failed at their intended stage. They covered the final shader, frozen scene, fixed camera, dropped touch travel, club boundary, silent master, hidden object, ignored drag, invisible Resume, missing startup advice, mislabeled asset and loss of pointer-lock notification. There was no deliberate hosted outage or native-device fault. Subsequent repair checks included a turning pedestrian replay and a valid MP3-only asset set outside the release.

**Visual inspection.** The opening camera drifts. A separate, stationary shot at the crossing checks for substantial changes with passing traffic. Looking at timed captures established the motion of the cook, steam, projections and people. Individual categories are not separately classified by the pixel comparison. Desktop and mobile comparisons covered returning under the moth, umbrella clearance, reflections, queue, club shutters, shop labels and all three objects. The smallest inspected landscape was 568 × 280. The production screenshots and moving excerpt in the README came from the final HTML.

**Independent checks.** An independent Codex tester received a separate, identical copy of the integrated walk and tried it without implementation notes. That pass led to clearer touch hints, matching shop and item codes, a larger radio, two-sided gate lettering, a higher umbrella and clearer queue boundaries. Claude Code reported `claude-opus-5-5` on both the discovery and confirmation calls. It reviewed selected source and checks without running the app. Five of six initial findings required action. The repairs covered graphics recovery, pointer choice on hybrid devices, gain scheduling, an audio fixture and evidence of motion from a fixed view. A separate camera check revealed a commuter stepping through the player. The confirmation covered all six repairs and found no outstanding blocker. I then strengthened the recovery test to compare all six camera components. The application bytes stayed the same. See the [review record](RUN_LOG.md#reviews).

## Known limits

- The tested browser was Chromium with hardware acceleration and WebGL 2. Very old browsers or embedded file viewers may lack graphics, decompression or Opus support. Use the hosted page on Android.
- No physical Android phone or tablet, mobile GPU, thermal test, operating-system interruption or speaker balance test. A desktop hardware sample cannot predict handset speed.
- This headless Chromium session denied pointer lock for free mouse look. Desktop drag and arrow keys worked. The native pointer-lock lifecycle was modeled separately. Physical hybrid hardware and other browser engines were not tested.
- If graphics are interrupted, the app pauses until the browser restores the graphics context. Reloading always starts a new visit. There is no saved position.
- The lane ends at the curb and club entrance. Fixed people and barriers occupy 55 collision discs, so even an apparently small gap can be too tight. The lit post near Fin & Fire marks one such gap. Moving shoppers give the camera room but can overlap other scenery.
- The rain, lighting, moving projections and looping gestures are real-time adaptations. Expect occasional reflection artifacts or very close objects when standing beneath a sign or in a crowd. No shop interiors, purchases or missions.
- Very fine markings, especially on the back of the radio, can be difficult to read in short landscape windows.
- The commuter regression samples hip clearance at selected arrival times. It cannot establish clearance for every limb or exclude sideways movement near a turn.

## Build cost

The cutoff was 2026-12-16 17:14:05 UTC. Writing these figures, the final checks, tagging and pushing the release came later. The [run log](RUN_LOG.md#clock) records the working periods.

| | |
|---|---|
| Started | 16 December 2026, 14:51:08 UTC |
| Elapsed | 2 h 22 min 57 s |
| Active | 2 h 15 min 4 s (about 135.1 minutes). No standing time ceiling |
| Operator | Four opening questions together, about 313 seconds fully idle including a failed submission. Design approval with the Pages rider, 160 seconds idle. Public source approval while work continued, no deduction |
| Codex | gpt-6.3-astra for orchestration, rendering, integration, six worker roles and release |
| Reviewer | Claude Code 2.1.348, verified claude-opus-5-5 on discovery and confirmation. Blocker reserve unused |
| API responses | 817 |
| Output tokens | 292,358, including 66,641 reasoning tokens |
| Input tokens | 1,377,345 uncached and 98,475,757 cached |
| Cost | No run-specific dollar meter or spending ceiling. No purchases. The two Claude Code estimates were $1.924678 and $0.7036724, about $2.63 for review alone |
| Coverage | Recorded Codex main session and six linked worker sessions, each response counted once |
| Weekly account meter | 11% to 16% used in the same 10,080-minute window ending 21 December 2026 at 23:36:18 UTC |

### Time by stage

The clock times are rounded. Concurrent work counts once. The release stage includes the Pages scan, deployment and live checks.

| Stage | Active minutes | Work |
|---|---:|---|
| Opening and design | 12.3 | Scope, stack, source trial and approval, less the idle waits |
| Foundation | 6.6 | Contracts, build tools, visibility decision and first gate |
| Parallel tasks | 22.0 | Set conversion, rendering, movement, sound and close-ups |
| Integration | 9.3 | Arrival, input, packaging and the first complete walk |
| Independent playtest | 13.4 | Separate production copy, overlapping fault checks and handoff |
| Polish and verification | 40.5 | Exclusive pass of 37 min 59 s, then verification and handoff |
| Reviews and repairs | 17.9 | Discovery, one repair batch, confirmation and the camera check |
| Release through cutoff | 13.1 | Packaging, public site, guide, media, online walk and release candidate |

### Recorded Codex activity by agent

| Agent | Model | API responses | Uncached input | Cached input | Output | Of which reasoning | First to last response |
|---|---|---:|---:|---:|---:|---:|---:|
| Main, renderer and integration | gpt-6.3-astra | 417 | 586,431 | 60,941,680 | 135,592 | 16,563 | 143 min |
| Scene conversion | gpt-6.3-astra | 55 | 142,594 | 5,402,636 | 21,789 | 5,392 | 12 min |
| Movement | gpt-6.3-astra | 51 | 69,186 | 2,963,504 | 29,461 | 14,189 | 15 min |
| Sound | gpt-6.3-astra | 26 | 37,903 | 1,171,413 | 16,633 | 6,209 | 8 min |
| Merchandise | gpt-6.3-astra | 39 | 73,665 | 2,643,503 | 25,656 | 5,645 | 13 min |
| Independent playtest | gpt-6.3-astra | 55 | 111,024 | 4,823,042 | 7,115 | 1,053 | 13 min |
| Polish | gpt-6.3-astra | 174 | 356,542 | 20,529,979 | 56,112 | 17,590 | 39 min |
| **All agents** | gpt-6.3-astra | 817 | 1,377,345 | 98,475,757 | 292,358 | 66,641 |  |

### Reading the figures

- The time spans in the last column include tools and overlap across agents. Cached tokens form part of total input and reasoning tokens form part of output.
- The weekly allowance covers the entire account. Other activity can change it. It does not measure money or the cost of this project.
- The Codex counts exclude the separate Claude service, local graphics and encoding, browser work and GitHub infrastructure. The reviewer estimates exclude the model probe and do not establish a bill. No overall dollar total is available.
