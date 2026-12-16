# Runtime contracts

Import types from `src/contracts/index.ts` and loading functions from `src/contracts/packet.ts`. Feature entry points export these names from `src/<folder>/index.ts`. Do not import a sibling module. Types, naming and packet order freeze at T00.

| Owner | Entry | Rules |
|---|---|---|
| T01 | assets/market/lane.gz | Prepare the single gzip packet below. Separate provenance in the same directory. |
| T02 | render · createStreet implements CreateStreet | Draw into the supplied full-screen canvas. Use Z-up and face +Y initially. Positive yaw turns toward +X. Direction is [sin(yaw)cos(pitch), cos(yaw)cos(pitch), sin(pitch)]. Resize takes CSS pixels. |
| T03 | movement · createController implements CreateController | No window key binding for E, Esc, R, M, P. Handle WASD, arrows, mouse and two touches. A touchHost above the canvas has pointer-events none. Give the joystick or other interactive descendants pointer-events auto. Use the canvas for look. Hide UI when inactive. Inject scoped style if needed. |
| T04 | sound · createSound implements CreateSound | Five prepared files in assets/sound/{rain,crowd,wok,traffic,club}.mp3. May also use .ogg instead of .mp3 for an individual loop. App invokes start within an entry gesture. |
| T05 | inspection · items: Item[], nearby(pose:Pose):Item or null, createExhibit(item:Item):Exhibit | Return detailed rotatable object for a separate Three scene with lights supplied by integration. Rotation implemented by exhibit. T06 routes drag events and builds the surrounding modal and prompt from Item fields. |
| T06 | src/app/main.ts | Import styles as text using esbuild .css loader and inject. Mount on #app. Exports are not required. The packet loader reads each asset once. Use performance time only while active. |

Positions are in metres. Walking x roughly ±3.0, y from -1.2 to 63.4. Counters near |x| 3.2. Preserve the curb spawn and leave the gateway visible. Obstacles are ground discs of solid standing people, seated customers and physical obstacles in the aisle. Their radius excludes the player. Do not block the aisle with moving passers-by or include people behind counters. Use the actual coordinates from the source. Representative E1 radio at (3.6,7), W3 board (-3.6,23), E4 tape (3.6,32). The street-level orientation and eye height are common to all features.

## MLK1 packet

Little endian. Decompress once. ASCII MLK1, uint32 length of the UTF-8 Market JSON directory padded with spaces to a multiple of 4 (count includes padding), directory. Then all track arrays in directory order. Then all part arrays in directory order. No padding between arrays. No paths or unrelated data in the packet.

Each track carries frames × 12 float32 values. Each frame has the first three rows of a 4×4 affine transform, row major, mapping the decoded coordinates to world coordinates. Time runs from zero inclusive to duration exclusive in seconds. Samples are uniformly spaced with no duplicate endpoint. Interpolate to the first sample on wrap. For a jump (vehicle wraps), hold the earlier frame until the next instead of interpolating across the street. Use continuous loops for gestures and walkers. Track -1 means identity. Use world-space geometry for static pieces and object-local geometry with absolute world matrices for movers. No other parent transform at runtime. One mesh part may share its track with other parts.

Each part has three consecutive uint16 arrays. XYZ triples per vertex decoded as min + step × value componentwise, triangle triples of zero-based vertex indices, and one zero-based surface palette index per triangle. Retain triangle winding. Surface rgb is linear base color, emission is a linear multiplier, pixel is material grain size in metres (0 for none). Other scalar properties normalized. Lamp color is linear RGB. Energy and size follow Blender. Optional direction is normalized from emitter toward target.

Keep original names and collection labels for distance grouping, moving parts and wet surface identification. Omit silver rain, ripple morphs and steam wisps replaced procedurally in T02. Keep real lamps, fixtures, vehicles, shoppers, stalls, threshold, signage, horizon and surrounding buildings. Report omitted effects to T02. See the trial in architecture §2.

## Checks

Task tests live in tests/<module>/*.test.mjs and use node:test. For TypeScript imports use bundle() in scripts/support.mjs. Browser probes may use pageFor() there. Keep profiles inside the named ignored scratch folder. Isolated checks run only the named module. Release smoke must open the actual HTML without imported source.
