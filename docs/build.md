# Build

```bash
python3 build/build.py
```

## Inputs
- `build/base.html` is the previous generated page. Its `<script>` is split at `var Dt=i=>document.getElementById` into the three.js bundle and the minified app.
- `build/head.html` replaces everything before the script.
- `build/extra.js` is inserted before `requestAnimationFrame(vd);window.sim=`.
- `build/app_min.js` and `build/three_part.js` are reference copies of the two halves (the build re-derives them from `base.html`).

## Patches
`build.py` applies exact-string replacements to the minified app through `R(old, new)`. Each `old` must occur once or the build stops with an assertion. Current patches cover: gearbox mode in `md`, tab class and resize in `ma`, `sliderProg` hooks, the `rs()` renderer sizing, extra gear labels, the label loop, the PCB and winding textures, scene colours.

## Output
`dc_servo_simulator.html` in the repository root (about 620 KB).

## Adding a change
1. UI or markup: edit `build/head.html`.
2. New behaviour: add code to `build/extra.js` (watch for name collisions with minified identifiers).
3. Change to the minified app: add an `R()` line in `build.py`.
4. Rebuild and verify (docs/testing.md), then commit.
