# Mercury Lane Walk run log

Orchestrator’s record of the go-codex-go build. Read the [design](../architecture.md) and [plans](../plans/README.md) after this log. UTC throughout on 16 December 2026 unless dated otherwise.

## Kickoff

| Item | Record |
|---|---|
| Started | 2026-12-16 14:51:08 UTC |
| Mode | Operator selected full. Converting an animated film set for interactive desktop and touch use needs separate graphics, controls and audio work. |
| Main session model | gpt-6.3-astra from current-session build accounting. Effort not reported. |
| Subagent models | Six gpt-6.3-astra workers on conversion, movement, sound, inspection, independent playtesting and polish, verified in the linked session records. |
| Review count | Claude Code probe succeeded, exit 0, verified true, sole reported model claude-opus-5-5, reply “ok”. Discovery, confirmation if changed and one blocker-only reserve. Probe consumed no round. |
| Ceiling | No standing ceiling or named money limit. No purchases. |
| Usage at start | 11% used in Codex’s 10,080-minute window, resetting 2026-12-21 23:36:18 UTC. Account tool and current-session record agree. |
| Meter | Account-wide including other activity. No dollar meter. Claude usage separate. |
| Delivery | [Private GitHub repository](https://github.com/highsierralabs/Mercury_Lane_Walk) created and verified PRIVATE under the signed-in owner. Push gated milestones and tags after approval. |

**The brief, word for word**

> $go-codex-go Take the Cyberpunk_alleyway_market and build an app a user can walk through the market.

**Opening questions**

1. I’ll call the new app Mercury_Lane_Walk unless you say otherwise. Where should people be able to walk through the original 3D market?
   - Offline desktop browser app with mouse-look, WASD, and a double-click launcher (Recommended)
   - Desktop browser plus Android phone and tablet touch controls, with mobile performance tested by emulation here
   - Standalone Windows app with keyboard and mouse
   - **Answer** “Desktop browser plus Android phone and tablet touch controls, with mobile performance tested by emulation here”
2. What should the first release of Mercury_Lane_Walk include? All options let you explore freely from the street to Umbra, with collision, pause, and reset.
   - Atmospheric walk with animated stalls, crowds, traffic, holograms, rain, and sound that changes as you move (Recommended)
   - The atmospheric walk plus optional interactions to inspect merchandise at a few stalls
   - A lighter sightseeing walk with static figures, animated rain and signs, and ambient sound
   - **Answer** “The atmospheric walk plus optional interactions to inspect merchandise at a few stalls”
3. Which build size should I use? Both include a design approval, an independent Codex playtest, and Claude Code Opus 5.5 review of selected project files through Anthropic, with one review, one confirmation if changed, and a blocker-only reserve.
   - Full — separate plans and parallel Codex workers for scene conversion, controls, sound, and polish, with no standing time ceiling (Recommended)
   - Small — two plans, one implementer, a two-hour target, and a hard ceiling of 240 active minutes
   - **Answer** “Full — separate plans and parallel Codex workers for scene conversion, controls, sound, and polish, with no standing time ceiling (Recommended)”
4. How should I deliver Mercury_Lane_Walk? Both choices include a runnable local copy, milestone commits and annotated design and release tags, with the original market repository left untouched.
   - Local only, with no remote or push (Recommended)
   - Create a private GitHub repository and push milestones and release tags
   - **Answer** “Create a private GitHub repository and push milestones and release tags”

## Design approval

| Design | Tag | Approved | The operator's words |
|---|---|---|---|
| 1 | `mercury-lane-walk-design-1` | 2026-12-16 15:11:21 UTC, first clock after reply | “Approved and build with one rider, it should be playable on my github.io.” |

The github.io rider is included in approved design 1 (A5, A9 and R7). At that point the agreement covered public hosting of the playable release and credits with private source. DC-01 below supersedes the private-source choice.

## Clock

- 14:51:08 · Start · 0 active min · 11% used.
- 14:59:47 · First clock after answers · 3.4 active min · 11%.
- 15:00:38 · Private visibility, identity, tracking and hooks verified · 4.3 active min · 11%.

- 15:03:08 · Browser prototype observed on two viewports · 6.8 active min · 11%. First export hit an evaluated-material mismatch, corrected in scratch.
- 15:03:46 · Pinned stack and copied ownership checker · 7.4 active min · 11%.
- 15:05:35 · Design drafted · 9.2 active min · 11%.
- 15:07:46 · All nine plans pass ownership · 11.4 active min · 11%.

- 15:11:54 · Approval and GitHub Pages configuration check · 12.9 active min · 11%.

- 15:12:46 · Design tag and main pushed privately. Pages returned HTTP 422 · 13.8 active min · 11%.

- 15:14:20 · DC-01 answered during contract work · 15.3 active min · 11%. No idle deduction.

- 15:16:35 · Foundation gate green on fixture. Bounded foundation test work took about one minute · 17.6 active min · 11%.

- 15:17:55 · T00 accepted. T01, T03 and T04 assigned to separate workers. T02 held by the orchestrator · 18.9 active min · 11%.
- 15:19:11 · All nine history scans passed. Verified public on GitHub after visibility change · 20.2 active min · 11%.
- 15:23:28 · T02 unanimated lighting trial inspected on desktop and phone size · 24.5 active min · 12%.
- 15:25:21 · Production packet renders with traffic and walking gestures · 26.3 active min · 12%.
- 15:26:47 · T04 accepted independently from final mixer output. T05 assigned in the free slot · 27.8 active min · 12%.

- 15:29:00 · T02 accepted after desktop, portrait and timed cooking studies · 30.0 active min · 12%.

- 15:30:00 · T01 accepted. GitHub Pages workflow source enabled on the public repository. No deployment yet · 31.0 active min · 12%.

- 15:35:19 · T03 accepted, including a separate run against 55 obstacles and the route in both directions · 36.3 active min · 13%.

- 15:39:20 · T05 accepted against final illuminated models and the warmed empty viewer. Wave gate due by 15:49 UTC · 40.3 active min · 13%.

- 15:39:53 · T01–T05 gate passed 8 tests plus the offline fixture in 13.6 s. Begin T06 · 40.9 active min · 13%.

- 15:43:06 · T06 M1 compiled. First standalone file opened on four viewports. Production test and fault work begins with a 15-minute check-only cap and a 15:58 UTC working deadline, exclusive of product repairs · 44.1 active min · 13%.

- 15:47:01 · Production task check passed all layouts and disabled graphics in 26.3 s · 48 active min · 13%.
- 15:49:09 · Full gate on unchanged export of 1b143b9 passed in 37.2 s. Started disposable fault variants and a newcomer pass against a separate matching copy · 50.1 active min · 13%.

- 15:50:25 · All 12 exported faults rejected, baseline green. No fault files in the repository · 51.4 active min · 13%.

- 15:52:07 · Committed T06 gate green in 37.5 s. Pushed b35fc0d to the verified public origin · 53.1 active min · 13%.

- 16:01:55 · Newcomer pass finished. T07 reconciled. Start the exclusive polish window, with a 45-minute floor and a 90-minute deadline subject to the exhaustion rule · 62.9 active min · 14%.

- 16:40:55 · T07 floor 16:47:35 and deadline 17:32:35. Worker started at 16:02:35 and exhausted the list by 16:40:34 after 37 min 59 s. I checked selected phone and desktop before and after views, including the reported weakest short-screen radio reverse. The decorative microprint is small with the entire antenna in frame. No remaining actionable items. Accepted under the exhaustion rule · 101.9 active min · 15%.

- 16:43:07 · Dispatched discovery on b74c9f9 after a 38.6 s committed gate and push · 104.1 active min · 15%.
- 16:50:25 · Verified discovery output dated 16:49:50. Six observations, none flagged as blocking. Reproduce and triage, check-only work limited to six further minutes with an initial deadline of 16:57 UTC · 111.4 active min · 15%.

- 16:55:55 · All repairs green. Nine tests and the production gate passed in 41.2 s. Review-related case work within the six-minute cap. Prepare a focused confirmation · 116.9 active min · 15%.

- 16:57:25 · Committed repair batch green and pushed. Confirmation began at 16:57:33 · 118.4 active min · 15%.
- 17:00:29 · Confirmation verified. No blocker. Reserve unused · 121.5 active min · 15%.
- 17:04:22 · T08 task and standalone offline checks passed. Demo captured · 125.3 active min · 16%.

- 17:09 UTC · A disposable binary differing by one byte at the same path still failed the account-name scan. The verified release blob passed. T08 deployment deadline restarts with the push · about 130 active min · 16%.

- 17:10 UTC · Public Pages workflow completed on 2438fc6. Repository homepage linked. HTTP 200 from both Pages and the GitHub download with identical digests · about 131 active min · 16%.
- 17:11 UTC · Live desktop round trip, three inspections, three emulated touch layouts, interrupted graphics and disabled graphics checks passed. Also inspected untimed visits on desktop, phone and tablet · about 132 active min · 16%.
- 17:12 UTC · T08 complete and release candidate 88ea382 committed. Allow ten minutes per check for the candidate and the final committed tree · about 133 active min · 16%.
- 17:14:05 · T08 release candidate passed and pushed. Confirmed README link on public main. Build cost cutoff · 135.1 active min · 16%.

**Waits on the operator**

Opening form submitted by 14:52:26. Read-only checks continued. The last recorded response at 14:53:45.659 and the first resumed clock at 14:58:59 bound about 313 seconds of idle time deducted. Replacement form returned all answers by 14:59:47. No other deduction for the opening.

Design form at 15:08:24, approval received by 15:11:21. Recorded waits of 120 and 40 seconds were fully idle. Deducted 160 seconds. Total opening and approval deduction approximately 473 seconds.

## Design changes

| Id | Raised | Agreed item | What | State | Design tag after |
|---|---|---|---|---|---|
| DC-01 | 15:12:46 | A9, R7 | GitHub Pages publishing source | Approved | `mercury-lane-walk-design-2` |

### DC-01 · GitHub Pages

The approved project is private. The GitHub Pages creation API rejected workflow hosting with HTTP 422, “Your current plan does not support GitHub Pages for this repository.” The signed-in owner has admin rights. Its existing project sites are backed by public repositories. No private files have been published.

Recommended option is a separate public Mercury-Lane repository containing only the built HTML and required notices. That creates a public location and leaves the full source private, with no purchase. Alternative is to keep only private GitHub and local delivery, which drops the live URL. Only T08 publication is blocked. Continue implementation and testing.

**Operator answer at the 15:14:20 reading** “Make the source repo public and link the github.io from there.”

Use one public source repository and its own linked Pages site. This supersedes the kickoff private choice and design 1's visibility restriction. No license for new work was chosen. The original market stays untouched.

## Implementation waves

- T00 ran alone. The orchestrator ran the foundation gate and the expected missing-package failure.
- T01, T03 and T04 went to fresh conversion, movement and sound workers. The orchestrator built T02. After sound completed, a fourth worker took T05. All used the shared contracts with separate paths. The orchestrator rechecked each module, inspected graphics and read signal and movement evidence. No changes to the supplied project.
- Raw packets and code for tests outside this project stay in the private review directory. The separate newcomer folder has its own offline installation of the browser driver and PNG reader.

### Newcomer pass

A fresh Codex worker with an isolated byte-identical production copy of 1b143b9, the promises in §1, workspace instructions and its own browser driver. It reported seeing no app code, design or implementation notes. It used the app in real time, reached the club doors and returned to the curb, found and turned all three pieces, checked sliding, boundaries and menus, saw rain, people, cooking, traffic and projections, and tried two-finger controls, cancellation, pause while moving and radio viewing in emulated phone orientations. Both contexts closed. No blockers or incidents. It did not establish audio quality, native focus handling, device performance or physical Android operation.

T07 takes the findings. Weakest was discovery from a phone on the centre line. Two unexplained tag schemes, a partly floating tape, a close umbrella, small radio print, a mirrored sign and a narrow-looking gap near Fin & Fire were also reported. Walking down the centre worked. I inspected the images and verified the public stall tags against the supplied shop table.

### Exclusive polish

The separate polish worker ran alone after the newcomer pass. Its production gate took 37.7 s. I reran the T07 task in 26.3 s on the final code. The regenerated standalone file measured 24,262,129 bytes. Details and remaining visual limitations are in [T07](../plans/T07-polish.md). The pre-review availability check found Claude Code 2.1.348 signed in, with the same pinned model in local instructions.

## Reviews

| Round | When | What was reviewed | Reviewer | Model as reported | Findings | Confirmed | Fixed in |
|---|---|---|---|---|---|---|---|
| Playtest | 15:49–16:02 UTC | Separate walk at 1b143b9, no implementation notes | Independent Codex test | gpt-6.3-astra | See newcomer pass | Interaction and presentation improvements | T07 |
| 1 | 16:43:07–16:49:50 UTC | b74c9f9 · architecture, contracts, product source, conversion, audio preparation, tests, fixtures, scripts and package/compiler configuration. No binaries, prior findings, plans or review history. | Claude Code, read-only discovery | claude-opus-5-5 | 6, no blockers | 5 actionable | c89c35f, 503f607, bcc92e0, 6e682f7 |
| 2 | 16:57:33–17:00:19 UTC | 0a312d9 · six repairs, focused source, tests and adjacent interfaces. Included the acted-on findings by design. | Claude Code, read-only confirmation | claude-opus-5-5 | 6 repairs addressed | 0 product regressions confirmed, 1 check gap | T06 check only |

### Discovery triage

Discovery, b74c9f9, read-only Claude Code result verified, reported claude-opus-5-5. No release blockers. I confirmed five actionable issues of six reported. No claim of hands-on review by Claude. It read selected source and tests, with only structural inspection of the radio and board modules.

1. The opening camera moves, so an image difference there alone cannot establish motion at rest. Separate still-camera check at the return crossing now compares rendered frames and monitors the submitted view. Individual motion categories remain visual checks.
2. Context loss reproduced the unsuitable startup advice. Pause and report interruption, retaining the pose for graphics restoration. Restored a working street and audio with WEBGL_lose_context.
3. Confirmed hidden keyboard guide in a fine-pointer browser reporting five touch points. Select by primary pointer, with a fallback for unknown devices.
4. Confirmed silence when the AudioParam method is absent. The alternate gain scheduling branch restored audible PCM and mute. No claim about a specific Firefox release.
5. A real MP3-only copy failed while the build would use the MP3s. The shared selector fixed this test. Current Ogg assets unchanged.
6. No false verification claim found. scripts/links.mjs accurately reports local paths only. Read and verify the instructions, media and credits separately during release.

Additional repair in the same batch. The recovery screenshot exposed a curbside commuter moving through the camera at the turn. A sampled regression failed at 0.125 m and now clears the camera. This was outside the reviewer's findings.

CLI attempt 1 succeeded, exit 0, verified true. The CLI estimated $1.924678 for this review alone. No reviewer tools ran the application.

### Confirmation triage

Confirmation at 0a312d9. Exit 0, verified true, sole model claude-opus-5-5. Six addressed repairs, no confirmed nearby regression or open release blocker. The reviewer saw final source and repro descriptions for those changes, without an earlier diff or binary assets. No hands-on testing by Claude. Reserve unused.

I confirmed one check gap. An image comparison on its own was weak evidence of position after graphics restoration. The compatibility case now reads the position and direction submitted to WebGL on both sides of interruption. A reset vector was rejected and the production reproduction returned the same six components at y = 0.88319 m. No product change after confirmation.

Limit the commuter claim to hip clearance on the sampled replays. It does not prove the anticipatory branch separately, every limb, or all loop phases. Pedestrian cycles are continuous. The large wrap applies to vehicles. Rain may contribute to a crossing difference. The paired captures show a car crossing, while individual categories still rely on inspection. The compatibility case establishes keyboard help in a simulated fine-pointer environment and gain scheduling in Chromium. Physical devices, native mouse locking, other engines, all audio encodings and arbitrary driver resets remain outside this evidence.

CLI estimate for the confirmation alone was $0.7036724.

## Decisions made for the operator

| Date | Decision | Where it is recorded |
|---|---|---|
| 2026-12-16 | Keep the completed Mercury Lane film project at 8eb2d74 read-only. Adapt its supplied set and sound in a separate app. | Kickoff and design |
| 2026-12-16 | Use gentle proximity hints, face the gate lettering both ways and mark the existing narrow gap with a lit queue post. Keep the original customer positions, collision, and a full view of the radio in short landscape. | T07 |
| 2026-12-16 | Use the neon moth gateway as the opening title. Match the three shop items with new models that can be examined from all sides. Keep pedestrian avoidance soft and block stationary figures. | T01–T06 |

## Incidents

| Id | When | What happened | What it cost | How it stands |
|---|---|---|---|---|
| I-01 | 14:58:59 | The opening turn closed while the form was pending. The operator reported “no active turn to steer”. | One failed submission process and roughly five minutes idle | Reissued the same form in an active turn. All four answers arrived. Keep the design turn open. |
| I-02 | 17:06 | The pre-push scan stopped the Pages push after the 41.3 s gate. The only match was in the Base64 scene payload. | Rechecked six assets and the uncompressed scene, then reran the gate | Documented the match in the [profile](GOVERNANCE.md#release-scan). Scoped the allow-list to the exact reviewed binary and rule. No change to the app or the remote during the rejection. |
| I-03 | 17:14 | Automatic review blocked optional removal of the discarded Chromium test profiles by policy. | Ignored browser scratch files remain on disk | Left the local profiles alone. No scoped test processes remained after the candidate run. Neither the repository history nor the site contains those profiles. |

## Resumptions

| When | By | From what state |
|---|---|---|

## Closeout

| | |
|---|---|
| Outcome | Complete. All nine plans are done. DC-01 changed publication, with the public source and live app both delivered. |
| Closeout written | 2026-12-16 17:15:39 UTC. Final checks, tag and push follow this record. |
| Active time | 136.6 minutes to this record, no standing ceiling. Deducted about 473 seconds of whole-run idle time. |
| Review | Both regular rounds used with verified claude-opus-5-5. Five initial actionable findings, three product and two checks. The commuter issue was found independently. One further check gap closed after confirmation. No confirmed repair regression, incomplete repair or open blocker. No reserve used. |
| Release tag | `mercury-lane-walk-v1.0.0` |
| Candidate gate | `npm run check` passed on clean 88ea382 in 42.1 s, including nine tests and the production walk. |
| Release checks | `npm run verify:release` passed on the same commit in 27.2 s. `node tests/app/release.mjs https://highsierralabs.github.io/Mercury_Lane_Walk/` passed on the deployed bytes. Compared both HTTP downloads with the committed file, inspected the gallery and decoded all nine media files. |
| Usage at closeout | Codex account tool, 16% weekly used, up from 11% in the same window. Account-wide and partial through the closeout. |
| Build cost | Through 17:14:05 UTC on 16 December 2026, 2 h 22 min 57 s elapsed and 2 h 15 min 4 s active. The Codex session records contain 817 responses and 292,358 output tokens. Total cost was unmetered. [Breakdown](BUILD.md#build-cost). Two reviewer-only estimates total about $2.63. |
| Tools installed | Cached npm packages local to the project and disposable checks, including Playwright and pngjs for the separate playtest. Used existing Node, Chromium, Blender, FFmpeg, GitHub CLI and Claude Code. No global install or new service on the machine. |

**Design drift.** `git diff mercury-lane-walk-design-1 -- architecture.md` covers DC-01, the change to R7 and A9, the related visibility checks, scope, status and decision. The operator explicitly selected public source with a linked Pages site after GitHub refused a private site. No other agreement changed. Kept eye height at 1.65 m. The initial approximate 2 m/s became 2.1 m/s. Portrait vertical view widened from 78° to 88°. The app is 24.26 MB against the 35 MB aim. The short, normal-clock desktop sample showed 8.0 ms median callback spacing locally. See the [timing table](BUILD.md#what-was-checked-and-what-was-not) for its scope.

**Verification.** The live site and the offline app matched byte for byte. The live desktop walk checked the route to Umbra and back, item inspection, position, rotation, sound and interruptions. Phone and tablet gestures, stationary traffic, graphics guidance and context recovery passed. The source project remained clean at 8eb2d74. The independent playtest, image comparisons, 12 rejected faults and review triage are recorded above.

**Remaining uncertainty.** No physical Android device, native pointer lock in this headless session, speaker assessment, actual OS eviction or cross-browser suite. Try the hosted walk on a phone and tablet, including backgrounding and resuming, headphones and a long walk. Fine print remains small in short windows. Moving people are scenery and the regression samples only some hip positions. See [known limits](BUILD.md#known-limits).

**Operator decisions.** No delivery decision is outstanding. Project licensing and an optional workspace index entry remain with the operator. The existing third-party notices ship in the HTML.
