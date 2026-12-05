# Physics model

Implemented in `iv(dt)` (minified app). State `rt`: output angle `angle` (deg), output angular speed `w` (rad/s), current `i`, drive `u` in -1..1.

## Constants
| Symbol | Value | Meaning |
|---|---|---|
| R (`ed`) | 7 ohm | winding resistance |
| L/R (`Kx`) | 0.7 ms | electrical time constant |
| `zi` | 0.002 V s/rad | motor back-EMF and torque constant |
| N (`Wn`) | 245 | gear ratio |
| eta (`ra`) | 0.8 | gearbox efficiency |
| J (`jx`) | 0.0024 kg m2 | inertia seen at the output |
| b (`Qx`) | 0.001 | viscous friction |

## Equations
- Target angle = (pulse_ms - 1) x 180, clamped to 0..180.
- Error = target - measured. Measured is the true angle, or a frozen 45 degrees when the potentiometer is disconnected.
- Controller: u = Kp x error + I term - Kd x speed(deg/s). P drops I and D, PD drops I. The integrator is clamped and only runs when the error is under 15 degrees.
- Dead band: inside it (and slow) the output is zero, the motor brakes and Position hold decides whether it stays active.
- Current: relaxes toward (u x Vs - zi x N x w) / R with the electrical time constant.
- Torque: T = zi x N x eta x i. Dynamics: J dw/dt = T - load - b w.
- End stops at about -3 and 183 degrees zero the speed.
- Flux readout is a constant 70 microwebers. The flux drawing scales with current.

## Pulse and period
Period = 1000 / frequency ms (50 Hz gives 20 ms). The drawing shows one period in the Simulation panel and two in the PWM panel. Duty = pulse x frequency / 10 percent.

## Checked behaviour
Node tests of `iv` at 5 V show settling in 0.5 to 1.1 s on 0 to 90, 90 to 180 and 180 to 30 degree moves, peak current under 0.9 A, overshoot under about 6 degrees for PD and PID.

## Gearbox
Bevel pair 1 : 1, then 10T to 35T (3.5), 10T to 35T (3.5), 10T to 40T (4), 10T to 50T (5). Total 245. Stage k speed = motor speed / cumulative ratio. Stage torque = motor torque x cumulative ratio x eta^(k/4) per stage.
