# Mercury Lane Walk

**[Enter Mercury Lane](https://highsierralabs.github.io/Mercury_Lane_Walk/)** in your browser. Nothing to install.

A taxi passes beneath the neon moth. Step into the alley and follow the sizzle to the wok, or browse a shelf of pocket radios on your way to Umbra. Turn around at the club doors to see the market from the other end.

[![The Mercury Lane gateway, neon moth and Enter Market button](docs/screenshots/entrance.jpg)](https://highsierralabs.github.io/Mercury_Lane_Walk/)

| | |
|---|---|
| ![Between Lucky Fold and Shortwave in the rain](docs/screenshots/street.jpg) | ![A cook at the wok behind the counter](docs/screenshots/wok.jpg) |
| ![The logic board counter under the green lights at Patch Bay](docs/screenshots/patch.jpg) | ![The two reels of a Last Rewind rental cassette](docs/screenshots/cassette.jpg) |
| ![Violet light spilling from the Umbra entrance](docs/screenshots/umbra.jpg) | ![Looking back along the stalls toward the floating jellyfish](docs/screenshots/homeward.jpg) |

## What you can do

- **Walk at your own pace.** Explore both sides of a 64-metre lane. Stop, look up or turn all the way around.
- **Watch the market go by.** Steam rises above the burners, people pass with umbrellas and a jellyfish floats over the stalls.
- **Listen for your next stop.** Traffic fades behind you. The club track grows louder as you approach the doors.
- **Follow the small arrows.** Look for a pocket radio at Shortwave, a logic board at Patch Bay and a VHS cassette at Last Rewind.
- **Turn an item over.** Drag to see the solder pads, check the tuning label or find the reminder to rewind. Close the view to carry on from the same spot.
- **Take a break.** Pause to silence the street, check the controls or go straight back to the entrance.
- **Keep a local copy.** On desktop, download the 24.3 MB file [delivery/index.html](https://github.com/highsierralabs/Mercury_Lane_Walk/raw/main/delivery/index.html) and open the saved file in a browser. The scene and sound travel with it.

## How to use it

![A short walk into the market](docs/screenshots/in-use.gif)

The first few steps from the crossing, with the controls hidden.

Choose **Enter market**. You can switch sound off before you start.

| On a phone or tablet | Action |
|---|---|
| Slide the left pad | Walk or sidestep. Move slightly to go slowly. |
| Swipe the scene with another finger | Look around while you walk. |
| Face a marked item and move closer | Tap **Inspect**, drag to rotate, then tap **×**. |
| Tap the pause symbol | Resume, switch sound on or off, or return to the entrance. |

| On desktop | Action |
|---|---|
| W A S D | Walk forward, sidestep left, walk back, sidestep right |
| ↑ ↓ and ← → | Walk forward or back and turn |
| Mouse | Look around. If the pointer is free, drag to look. |
| E | Inspect a nearby item or put it back. You can also click the prompt or click while the mouse is captured. |
| Drag and × | Rotate an item and close its view |
| Esc | Pause or resume. In a close-up, put the object back. |
| P | Pause or resume |
| R | Return to the entrance |
| M | Mute or restore sound |
| Enter | Start or resume, or activate a focused button |

On touchscreens, the pad sits on the left. When you face a nearby item, its **Inspect** button appears on the right.

![The Shortwave pocket radio prompt and movement pad in landscape](docs/screenshots/touch.jpg)

## What stays on your device

The market runs in the page. The local file passed a walk with networking disabled. There is no account, saved route, purchase history or microphone input. The online version downloads from GitHub Pages.

## Good to know

- Use a current browser with WebGL 2 and hardware acceleration. On Android, open the [live page](https://highsierralabs.github.io/Mercury_Lane_Walk/) in Chrome. Give the first download a moment.
- The curb and closed club doors mark the ends of the walk. In a crowd, back up and move toward the middle of the lane.
- On small screens, turn the phone upright for a larger view of the radio.
- Phone and tablet controls were tested by emulation on a desktop GPU. Physical Android performance and speaker balance are unverified. [More about the limits](docs/BUILD.md#known-limits).

## Under the hood

Three.js draws the street from your viewpoint. Web Audio uses the same position to mix the sounds around you. The original [Mercury Lane film set](https://github.com/highsierralabs/Cyberpunk_alleyway_market) supplies the geometry, motion and recordings. See [how the walk was built and checked](docs/BUILD.md), the [design](architecture.md), [run log](docs/RUN_LOG.md) and [credits](THIRD_PARTY.md).

## Build cost

Built on 16 December 2026 with the go-codex-go skill in Codex. Figures cover the brief through the accounting cutoff at 17:14:05 UTC, before the final checks and release push.

| | |
|---|---|
| Time | 2 h 22 min 57 s elapsed, 2 h 15 min 4 s active |
| Operator | Four opening answers, design approval with Pages hosting, then approval to make the source public |
| Team | gpt-6.3-astra with six workers on the same model. Two Claude Code reviews on claude-opus-5-5 |
| Recorded Codex output | 292,358 tokens across 817 API responses |
| Cost | Total unmetered. Claude Code estimated $2.63 for the two review calls alone |

See the [breakdown by stage and agent](docs/BUILD.md#build-cost) for coverage and exclusions.

## License

No license has been chosen for this repository yet. The [original set, Three.js and recording notices](THIRD_PARTY.md) apply to those materials.
