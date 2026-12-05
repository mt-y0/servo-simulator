# CLAUDE.md - project index

DC servo motor simulator: one self-contained HTML file (three.js bundled) plus a small Python build step. Read this first, then the doc you need.

## Documentation index (docs/)
| Doc | Read it when you need to |
|---|---|
| [docs/overview.md](docs/overview.md) | understand what the project is, its goals and its layout |
| [docs/architecture.md](docs/architecture.md) | understand how the file is assembled, the render loop and how the code is organised |
| [docs/physics.md](docs/physics.md) | change the motor, gearbox or controller model |
| [docs/ui.md](docs/ui.md) | change panels, theme, tabs, canvases or the gearbox inspector |
| [docs/build.md](docs/build.md) | rebuild the HTML or add a patch to the build |
| [docs/testing.md](docs/testing.md) | verify changes with headless screenshots and physics checks |
| [docs/changelog.md](docs/changelog.md) | see what changed and why |

## Quick facts
- Deliverable: `dc_servo_simulator.html` (generated, do not hand-edit).
- Sources: `build/` (`head.html` CSS and DOM, `extra.js` new UI code, `base.html` previous build with the minified app, `build.py` assembler).
- Reference design: `docs/assets/reference.png`.
- Secrets live only in `.env` (git-ignored). Never commit it. Use `.env.example` as the template.

## Working rules
- Edit `build/head.html`, `build/extra.js` or the patch list in `build/build.py`, then run `python3 build/build.py`.
- The app code in `base.html` is minified. Patch it with exact-string replacements in `build.py` (each must match once).
- Names declared in `extra.js` must not collide with the minified short names (`sp`, `C`, `FC`, `IC` already did once).
- Keep the idle render skip working: any new input that changes the scene must wake the loop (see docs/architecture.md).
