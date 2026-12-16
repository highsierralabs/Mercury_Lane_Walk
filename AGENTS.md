# Working on Mercury Lane Walk

Read [architecture.md](architecture.md) §§1, 3–7 and your [plan](plans/README.md) before any change. [O] observed here, [N] from Synthwave_City or Midnight_Vector, [I] intended, [W] cited documentation. Session instructions take priority, followed by the design and binding contracts, installed library source, this file and the owning plan. Report contract disagreements to the orchestrator.

## Start here

Use PowerShell from the app root. Inspect `git status -sb` before work. This is a separate project. The offered sibling Cyberpunk_alleyway_market is read-only. Never save into it, import its code with bytecode enabled or touch a live Blender session. No other project contents as inputs. No global changes, secrets, personal paths, user profiles, publication or uploads beyond the approved public remote, selected review materials and release-only GitHub Pages deployment. Only the orchestrator edits RUN files, manages dependencies, stages, commits, tags and pushes.

[O] Ran `npm install --offline --ignore-scripts --no-audit --no-fund` with a warm cache and `npm ls --depth=0`. For a fresh clone use the lockfile. Run `node scripts/plans-check.mjs --unowned` from the root. The checker counts tracked and unignored untracked paths.

[O] `npm run build -- --fixture` builds the transport fixture. `npm run check` checks the tree. `npm run task -- T00` checks foundation (substitute your plan id). `npm test` runs logic. `npm run verify:release` rejects an absent package. [O] At integration `npm run build` emits dist/index.html, the gate uses tests/app/walk.mjs and waits for [data-action="enter"]:enabled, and the packaged check uses tests/app/release.mjs. Read src/contracts/README.md for exact entry points. Never run the shared gate or package while a sibling is writing.

## Stack

- [O] Node 24.14.1, npm 11.11.0, esbuild 0.28.2, TypeScript 5.9.3. Classic bundling and inline data worked on a scratch file opened by file URL. Do not require imports from disk at playback.
- [O] Three.js 0.187.0 uses WebGL2. Chromium 156.0.8078.4 revision 1248 is cached and matches Playwright 1.64.1. Use a new profile below `.scratch/<task>/` and close it in a finally block. GPU probe used ANGLE D3D11 on the 4070 SUPER. Record the actual renderer. Desktop emulation cannot measure an Android GPU.
- [N] Keep shader diagnostics on. Avoid undefined smoothstep bounds and fractional powers of negative inputs. [O] The unlit probe loses depth. Inspect real page captures, including portrait and extreme look directions. Do not infer visible results from state variables.
- [O] Invoke `blender.exe` below `$env:ProgramFiles\Blender Foundation\Blender 5.2` using background mode, factory startup and disabled auto-execution. Blender 5.2.2 evaluated materials differ from original IDs. Use their original pointers or names. Inspect shader nodes by type. FFmpeg 9.0.2 is on PATH. Preserve all original attributions.

## Lessons from the first wave

- [O] The controller turns right for positive yaw. Its reset clears input. It owns arrow keys and WASD, the app owns E, Esc, P, R and M. Desktop headless file navigation denied pointer lock in the isolated check. Keep drag-to-look. On touch allow a contact on the pad and another on the canvas. Wait for compositor delivery before sampling gestures.
- [O] The decoded production packet has 55 collision discs. A passing route uses the west side at x = −1 from y = 7 to 32, then the east side at x = 1.4 until y = 55, then the centre to the club. The movement plan records counter approaches.
- [O] The street renderer expects a canvas with CSS dimensions. Call resize on initial paint and viewport changes. The motion packet uses shared parent cycles and bounded vehicle wraps. Use elapsed seconds. Separate the paused clock from audio resume and call sound.start in the user gesture.
- [O] The source scene and sounds regenerate byte-for-byte here with the pinned tools. Background conversion looks up original material IDs. Do not export moving lamps as fixed headlights or mix a single film soundtrack.

- [O] A swipe can suppress the next compatibility click in emulated Android Chromium. Use the touch pointer release for deliberate button actions. Allow compositor delivery after CDP contacts. Integration tests observe screenshots, submitted camera uniforms and final Web Audio output from the actual compiled file. They control animation timestamps for travel. Measure timing without that clock.
- [O] Exhibit models face positive Z in a separate Y-up view. A warmed Three.js stage kept one shared DFG texture after cleanup. The inspection test compares against the same empty warmed scene.

## Run governance

Full go-codex-go. The orchestrator alone writes [the log](docs/RUN_LOG.md), reviews evidence, and makes decisions within the agreement. For a necessary change to §7 record the evidence, set the affected plan blocked and immediately tell the orchestrator. Only the operator can change those terms. No standing ceiling. Record unit clocks, give long work deadlines, and follow the case and review budgets in §6. One newcomer test, exclusive polish, independent discovery and confirmation after changes, reserve only for a remaining blocker. No private review material in this tree.

## Plans and acceptance

Every task has a plan before code. Draft becomes ready after reconciliation, then in-progress when started. Record dated progress at each handoff, surprises, decisions, outcomes, failed repairs and incidents. Keep updated current. Work only in owned paths and your named ignored scratch folder. A defect outside them is a report. Manifests, scripts, configs and contracts belong to T00. After freeze request exact additive changes there. Never work around a contract. Only the solo polish task may tune other modules under its stated mandate.

Stop and report a blocking dependency, an agreement change, two failed repairs to one behavior or a deadline. Never weaken a gate to get a pass. Run acceptance and the task check, inspect visible product evidence, record what ran and what was not verified, and close tools and child processes. A plan is done after accepted evidence and outcomes, abandoned only with its reason. Never claim a check you did not run. A check proves only what it tested.

## Git

Direct to main. In a new clone run `git config core.hooksPath .githooks`. LF text. Only the orchestrator runs git writes and pushes approved milestones and immutable annotated tags to the verified public origin after the gate. Use explicit paths and printable ASCII imperative subjects up to 72 characters with `T03: `, `T03 M1: ` or `RUN: ` prefix. No AI attribution, blanket staging, ignored files or history rewrites. Scratch, dist and installed dependencies are ignored. See [governance](docs/GOVERNANCE.md).

## Sources

Read 2026-12-16. [O] Market release, layout, material and motion helpers at 8eb2d74, local Git_Governance 1.1, go-codex-go, installed Three.js renderer and buffer code, browser pins and Blender data. [N] Graphics notes from the neighbouring builds above. [W] [Three.js](https://threejs.org/docs/), [Playwright emulation](https://playwright.dev/docs/emulation) and [pointer lock](https://developer.mozilla.org/en-US/docs/Web/API/Pointer_Lock_API).
