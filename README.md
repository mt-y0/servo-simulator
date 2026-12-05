# DC Servo Motor Simulator

An interactive 3D simulator of a hobby DC servo motor. It shows the servo broken down into its parts and simulates the current, torque, magnetic flux, the potentiometer feedback loop, the PWM command signal and the 1 : 245 gearbox. Everything runs in the browser from a single HTML file, with no server and no internet connection.

![Reference layout](docs/assets/reference.png)

## Features
- 3D model with a clear case, output horn, 4-stage gearbox, DC motor (magnets, armature, commutator, brushes), potentiometer and control board. Exploded view and per-part descriptions.
- PWM input of 1.0 to 2.0 ms (0 to 180 degrees) with a one-period figure, a command/feedback scope and a PID, PD or P controller.
- Live current, torque, speed, flux, back-EMF and error, plus 2 s analysis graphs.
- Potentiometer feedback explained step by step. Disconnect it to see the motor stall against the end stop.
- Clickable gearbox panel that isolates the gears and explains every stage ratio.
- Pseudo-3D magnetic flux view with animated field lines.
- Glass-style UI that redraws only when something moves, so idle CPU use is near zero.

## Install
There is nothing to install to run it.

```bash
git clone https://github.com/mt-y0/servo-simulator.git
cd servo-simulator
xdg-open dc_servo_simulator.html      # Linux  (macOS: open, Windows: start)
```

Requirements: a recent Chrome, Edge, Firefox or Safari with WebGL 2.

## Usage
| Control | What it does |
|---|---|
| Play / Pause / Stop | run, freeze, or reset the servo to 0 degrees |
| PWM input slider or number | pulse width 1.0 to 2.0 ms, linked to the target angle |
| Target angle | 0 to 180 degrees, linked to the pulse width |
| Controller | PID, PD or P, and Position hold on/off |
| Overview, DC motor, Gearbox, Potentiometer, Circuit, Explode | camera presets and exploded view |
| Gearbox panel (bottom) | click to inspect only the gears and the ratios; click Back to return |
| Magnetic flux panel (bottom) | click to switch between the 3D and cross-section views |
| Components tab | highlight a part and read what it does |
| Analysis tab | 3D view on the left, graphs and the stop-rule table on the right |
| Settings tab | Kp, Ki, Kd, dead band, supply voltage, load torque, PWM frequency, simulation speed, case opacity, overlays |

Mouse: drag to rotate, scroll to zoom, right-drag to pan, click a part to select it.
Simulation speed defaults to 0.1 times real time so the gears are easy to follow; raise it in Settings for real time.

## Rebuilding from source
The shipped file is generated from the sources in `build/`.

```bash
python3 build/build.py     # writes dc_servo_simulator.html
```

Python 3 is the only requirement. See `docs/` for the architecture and how to change the UI or the physics.

## Documentation
Start at [CLAUDE.md](CLAUDE.md), which indexes everything in [docs/](docs/).

## License
No license has been chosen yet. Add one before redistributing.
