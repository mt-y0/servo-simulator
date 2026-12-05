# Overview

## What it is
A browser simulator of a DC servo: a permanent-magnet DC motor, a 1 : 245 gearbox, a potentiometer and a control board that holds a target angle set by a 1 to 2 ms PWM pulse.

## Goals
- Show the servo broken down into its real parts in 3D.
- Simulate current, torque, rotation speed and magnetic flux.
- Show what the potentiometer does and how feedback stops the horn at the target angle.
- Let the user change the PWM input and the controller.
- Show the gearbox motion and explain each ratio.
- Stay light on CPU and look like a polished glass-style app.

## Layout of the repository
```
CLAUDE.md                  index of the docs
README.md                  install and usage
dc_servo_simulator.html    generated deliverable
build/                     sources and build script
docs/                      documentation and assets
.env / .env.example        local secrets (git-ignored) and template
```

## Screens
- Simulation: controls on the left, 3D view in the centre, live data on the right, four panels along the bottom.
- Components: part list, exploded view slider, case transparency.
- Analysis: 3D view left, graphs and stop-rule table right.
- Settings: controller gains, supply, load, PWM frequency, speed, overlays.
