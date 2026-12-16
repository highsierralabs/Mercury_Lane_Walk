# Mercury Lane scene packet

`lane.gz` holds the geometry and looping performances used by the street renderer. It comes from the original Mercury Lane animated market by Kris E. Granholm. The source [MIT notice](NOTICE.txt) accompanies the adapted scene and motion code.

| Input or output | Identity |
|---|---|
| Supplied `Cyberpunk_alleyway_market` checkout | `8eb2d74c31f5e32b4e55a20902214ab9d4436f6b` |
| `delivery/Mercury Lane.blend`, SHA-256 as listed in `delivery/index.json` | `1db01e569fd43fdd218c6a0f640147b953cd8c88d2799c7b4cb6633ffbc77d85` |
| `lane.gz`, SHA-256 | `77e2dfe63d65ac1d70865d22bf10b4d3c0860a6c0c8e675c9e1a12aa3b85d685` |

## Regeneration

A normal app build reads the prepared packet. For conversion, put the supplied market checkout beside this project. Run in PowerShell from the app root with the app dependencies installed. Blender 5.2.2 LTS includes the needed Python modules. The background process checks the source digest, samples the scene and writes only to this project's scratch directory. It exits without saving the Blender file.

```powershell
$blender = Join-Path $env:ProgramFiles 'Blender Foundation\Blender 5.2\blender.exe'
& $blender -b --factory-startup --disable-autoexec '../Cyberpunk_alleyway_market/delivery/Mercury Lane.blend' --python-exit-code 1 -P conversion/export.py
if ($LASTEXITCODE -ne 0) { throw 'Export failed' }
node tests/conversion/market.test.mjs .scratch/T01/lane.gz
if ($LASTEXITCODE -ne 0) { throw 'Packet check failed' }
Get-FileHash -Algorithm SHA256 -LiteralPath .scratch/T01/lane.gz,assets/market/lane.gz
```

Compare the digests before replacing the prepared file. The same Blender build produced identical bytes on two local runs. Different platforms or library versions may change the compressed output. Inspect differences before accepting a new packet. Run `npm run task -- T01` to check the copy used by the app.

## Contents

The [MLK1 contract](../../src/contracts/README.md) describes the binary layout. The [exporter](../../conversion/export.py) keeps the source's metre scale, Z-up coordinates, object and collection names, triangle order and face materials. Geometry is quantized within each part. A single surface index per triangle lets the renderer batch by region.

| Item | Count |
|---|---:|
| Parts in 49 source collections | 1,952 |
| Vertices | 1,159,179 |
| Triangles | 1,912,892 |
| Used surfaces | 262 |
| Lamps | 162 |
| Fixed parts / moving parts | 987 / 965 |
| Absolute affine tracks | 757 |
| Collision discs | 55 |
| Gzip bytes / decoded bytes | 16,196,355 / 47,802,282 |

The 35 stationary customers and people in the public aisle use their actual root positions. Their discs also cover occupied stools. Two pedestrian guards and 18 samples along the club's rope barriers use the dimensions in the source's `city/frontage.py` and `city/umbra.py`. The player radius is applied separately.

## Adaptation for continuous playback

- The [motion baker](../../conversion/motion.py) samples the 24 fps character performances, including utensils and held merchandise. It fits blinks to whole cycles. The film ends before a walker completes one circuit. All eight commuters now follow the complete original oval every 110 seconds, with whole strides chosen from each actor's original speed and gait.
- Eight vehicles use the source translation keys. Their wheelsets complete whole rotations over the 90 m pass. A 96 Hz sample rate limits wheel distortion during interpolation. Only vehicles have a horizontal wrap flag.
- The moth, bowl, cassette and jellyfish use the original driver formulas with frequencies adjusted to meet at the loop seam. Rigid details share their moving parent's coordinate system. The rental deck retains its scan bars and running digits.
- The renderer supplies rain, expanding ripples and steam in place of 183 rain meshes, 18 ripple meshes and 14 steam meshes. The wireframe steam symbol above the bowl stays with the sign. The nine burner-tip shapes, lamp parameters and surface palette are sampled at frame 1. Animated shader parameters, moving light sources, camera cuts and Cycles compositing are outside MLK1. Vehicle light geometry travels with the coachwork.
