# Architecture

## One file, three layers
`dc_servo_simulator.html` is `head.html` (CSS and DOM) + one `<script>` that contains
1. the three.js r170 bundle (minified, names are 1 to 3 letters),
2. the minified application code (scene, model, physics, original UI),
3. `extra.js` (UI v2 code), spliced in just before the final `requestAnimationFrame(vd)`.

Everything lives in one IIFE, so `extra.js` can call and redefine functions from the minified app.

## Redefinition trick
`function cv/rv/av/ov/lv` and `xr` are declared again in `extra.js`. The last declaration wins, so the old versions become dead code and the new ones are used by the minified loop.

## Stage and layout
The page is a fixed 1672 x 941 stage (`#app`) scaled to the window with a CSS transform. Panels are absolutely positioned. In the Analysis tab `#app.ana` hides the side and bottom panels and re-lays out `#view` and `#analysis`. The WebGL renderer follows `#view`'s size through `rs()`, which also updates the camera aspect. Label coordinates are scaled by `VW/1045` and `VH/608`.

## Scene
- Part groups are stored in `Ce[key]` with `{name, desc, explode, group}`. Groups: `case`, `motor`, `gear`, `horn`, `pot`, `elec`.
- Overlays: current dots along wires and the armature, flux lines in the rotor cross-section, torque rings, coil force arrows.
- A second small WebGL renderer draws the gear train for the Gearbox panel.

## Render loop (`vd`)
1. Advance the physics with sub-steps of about 0.2 ms.
2. Idle test: if the motor is at rest, there is no camera tween, the explode slider has settled and nothing woke the loop for 0.9 s, draw one final frame, then return early on every following frame.
3. Otherwise update gears, wires, particles, labels, render both canvases, and refresh the readouts every third frame (`cv`).

`wake()` extends the active period. It is bound in capture phase to input, change, click, pointerdown, wheel, keydown, resize and touchstart, and to pointermove while a button is held. Any new interaction path must call `wake()`.

## Canvases
2D canvases carry `data-w` and `data-h` (CSS size) and a doubled `width`/`height`. `xr(id)` returns a context already scaled for crisp output.

## Debug hash
`#gear`, `#ana`, `#comp`, `#set`, `#ex`, `#mv` open a view directly (mv sets a 1.9 ms pulse). Combine with commas, for example `#ana,mv`.
