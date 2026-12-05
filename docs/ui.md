# UI and theme

## Theme
Apple-style frosted glass: translucent gray-black panels, `backdrop-filter: blur(30px) saturate(160%)`, 1 px light border, soft shadow, 22 px radius. Accent is a muted steel blue (`--ac`), data colours are muted sand, sage and lavender. No emojis anywhere; every icon is an inline SVG (`svg.ic`, stroke `currentColor`).

Custom controls: segmented tab bar, iOS toggles, sliders with a filled track (`--p` updated by `sliderProg()`), glass selects.

## Animation
`.pop` panels fade and rise on load with staggered delays, tab pages use `fade`, buttons scale on press, the Gearbox panel lifts on hover, SVG labels fade in. Use `animation-fill-mode: backwards` on anything that also has a hover transform.

## Panels
| Panel | Element | Notes |
|---|---|---|
| Simulation controls | `#left` | transport, PWM group with one-period figure `#mini`, target angle, controller |
| 3D view | `#view` | canvas `#c`, SVG callouts `#overlay`, chips, `#gearinfo` |
| Real-time data, Motor state, Potentiometer role | `#data`, `#state`, `#potc` | dial canvas `#dial` |
| PWM signal | `#b1` canvas `#scope` | command and feedback channels, t on, T, duty, error |
| Internal calculations | `#b2` | SVG icon rows |
| Gearbox motion | `#b3` | click toggles the gear inspector |
| Magnetic flux | `#b4` canvas `#field` | click toggles 3D and cross-section |
| Analysis | `#analysis` | canvas `#graph`, table `#logic` |

## Gearbox inspector
`gset(true)` hides every part group except `gear`, moves the camera, shows `#gearinfo` and the five stage labels (entries with the `m` flag in `_d`). `md()` leaves the mode. The table and formulas refresh in `cv()` while `gmode` is true.

## Flux view
`fluxScene()` projects 3D points with a yaw and pitch, stacks rotor, magnet and yoke slices back to front, then draws the N to S through-lines on the front plane and animated return loops outside the yoke. Line skew follows the current.

## Textures
PCB: generated solder-mask texture (`yx`) with traces, pads and silkscreen. Windings: copper strand texture (`vx`). Metals use plain colours with a light brushed noise.
