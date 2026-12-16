# Mercury Lane sound

The walk uses five excerpts from the supplied Mercury Lane market at `8eb2d74`. The source credits and recording terms below follow that project's `sound/sources.json` (accessed there on 2026-12-15). The field excerpts came with the set. The wok recording is the supplied Freesound HQ preview.

| Loop | Original recording | Creator | Terms |
|---|---|---|---|
| Rain | [Light Rain Distant Thunder July 5th 2016](https://commons.wikimedia.org/wiki/File:Light_Rain_Distant_Thunder_July_5th_2016.wav) | kvgarlic | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Crowd | [Cafe ambiance](https://commons.wikimedia.org/wiki/File:Cafe_ambiance.ogg) | Marble Toast | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Wok | [frying rice on a wok.wav](https://freesound.org/people/soundofsong/sounds/679946/) | soundofsong | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Traffic | [Sunday in the city street noise1](https://commons.wikimedia.org/wiki/File:Sunday_in_the_city_street_noise1.ogg) | cori | Public domain |
| Club | [Slampe - Synthwave House](https://opengameart.org/content/slampe-synthwave-house) | Fupi | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |

## Rebuild the loops

The ordinary app build uses the checked-in Ogg Opus files directly. To recreate them, put the original market at `../Cyberpunk_alleyway_market` or pass its root as the first argument. From the walk root run the following with Node 24 and FFmpeg 9.0.2 with libopus.

```powershell
node audio/prepare.mjs
npm run task -- T04
```

[prepare.mjs](prepare.mjs) pins the input file hashes, offsets, loop periods, fades, filters and bit rates. It decodes the recordings to 48 kHz, crossfades the wrap at equal power, matches RMS levels and softens peaks. The club excerpt includes two short reflections and spans 16 bars. A decode check measures duration, levels and the seam before copying the complete set from `.scratch/T04/loops` into `assets/sound`.

The [live mixer](../src/sound/index.ts) plays the stereo rain and crowd across the lane. It pans and filters mono traffic, cooking and music according to the listener's position and heading. Entry unlocks one Web Audio context. Muting keeps time and pausing fades out before suspending the context.
