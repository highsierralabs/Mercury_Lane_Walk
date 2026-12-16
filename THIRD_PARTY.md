# Third-party notices

Mercury Lane Walk includes the following work. These notices also travel with the portable HTML.

## Original set and motion

The walk adapts [Kris E. Granholm’s Mercury Lane](https://github.com/highsierralabs/Cyberpunk_alleyway_market/tree/8eb2d74c31f5e32b4e55a20902214ab9d4436f6b). It includes converted geometry and re-timed performances. See the [scene inventory](assets/market/README.md) for the source digest, changes and reproduction steps.

```text
MIT License

Copyright (c) 2026 Kris E. Granholm

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Three.js

The app bundles [Three.js](https://github.com/mrdoob/three.js) 0.187.0, including its geometry utilities.

```text
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## Sound recordings

The walk uses five excerpts from the supplied Mercury Lane market at `8eb2d74`. The source credits and recording terms below follow that project's `sound/sources.json` (accessed there on 2026-12-15). The field excerpts came with the set. The wok recording is the supplied Freesound HQ preview.

| Loop | Original recording | Creator | Terms |
|---|---|---|---|
| Rain | [Light Rain Distant Thunder July 5th 2016](https://commons.wikimedia.org/wiki/File:Light_Rain_Distant_Thunder_July_5th_2016.wav) | kvgarlic | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Crowd | [Cafe ambiance](https://commons.wikimedia.org/wiki/File:Cafe_ambiance.ogg) | Marble Toast | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Wok | [frying rice on a wok.wav](https://freesound.org/people/soundofsong/sounds/679946/) | soundofsong | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Traffic | [Sunday in the city street noise1](https://commons.wikimedia.org/wiki/File:Sunday_in_the_city_street_noise1.ogg) | cori | Public domain |
| Club | [Slampe - Synthwave House](https://opengameart.org/content/slampe-synthwave-house) | Fupi | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |

The [audio preparation notes](audio/README.md) identify the processing used for these excerpts. The build tools and browser test libraries run during development and are absent from the shipped app.
