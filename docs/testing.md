# Testing

## Headless screenshot
```bash
chromium --headless=new --no-sandbox --use-gl=angle --use-angle=swiftshader \
  --enable-unsafe-swiftshader --enable-logging=stderr --v=0 \
  --window-size=1672,941 --virtual-time-budget=15000 \
  --screenshot=/tmp/out.png "file://$PWD/dc_servo_simulator.html#ana,mv" 2>&1 | grep CONSOLE
```
Any `Uncaught` line is a bug. Software rendering is slow, so simulated time barely advances: the motor will look at rest or just starting. Use it for layout and error checks, not for motion.

## Hash views
`#gear`, `#ana`, `#comp`, `#set`, `#ex`, `#mv` (see architecture.md).

## Crop for detail
Render with `--force-device-scale-factor=2` and crop with Pillow to inspect one panel.

## Physics check
Extract the block from `var ed=7` to `function nv` plus `var oa=`, `eval` it in Node, set `wt` (pulse, kp, ki, kd, dead, vs, load, freq, speed, sig, fb, hold, ctrl) and call `iv(0.0002)` in a loop. Record peak current, overshoot and settling time.

## Manual checklist
- Move the PWM slider: horn, graphs and scope follow.
- Disconnect the potentiometer: state turns to a stall warning.
- Click the Gearbox panel and Back.
- Switch all four tabs and the flux view.
- Leave it idle: CPU should fall to near zero after a second.
