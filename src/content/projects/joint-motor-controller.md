---
title: Motor controller for robot joints
summary: STM32 firmware and Linux tools for robot joint motors, including a correction that cut encoder error from 2.5 to 0.3 degrees RMS.
period: 2025 to 2026
featured: true
order: 1
tags: [embedded, controls, software]
highlights:
  - "New joint firmware in C++ that builds for three boards and can be tested on a PC"
  - "Encoder error cut from 2.5 to 0.3 degrees RMS on the joint tested, with no new hardware"
  - "Traced a motor that ran at full power after a crash to the state of one pin during start-up"
role: Firmware and tools
team: Solo, at Clutterbot
tools: [C++20, STM32, Python, pybind11, CMake, GoogleTest, GitLab CI]
myPart:
  - Firmware for the joint boards, and the Linux tools around it
  - The safety behaviour, from the heartbeat timeout to the hardware watchdog
  - The encoder calibration and the live tuning tools
  - CI with unit tests and static analysis
othersPart:
  - The circuit boards were designed by our embedded team
cover: ../../assets/projects/joint-motor-controller/calibration-cover.png
coverAlt: Encoder error against rotor angle, about 15 degrees each way raw and close to zero after calibration
videos: []
draft: false
---

## The problem

I wrote new firmware meant to run every joint motor, first on the life-test rigs and later on the robot. The robot design changed before it got there. Joints needed to hold position under a load that changes with their angle, stop safely on their own when something went wrong, and be tuned while running.

I chose C++, the company's first STM32 firmware in it, because it is the language I know best. Its usual drawbacks on a microcontroller come from features such as exceptions and heap allocation, which can simply be left out, and it let me test the control code on a PC.

## What I built

Each joint has a motor, a gearbox and a Hall effect absolute encoder (a sensor that reads the angle of a magnet on the shaft), driven by an STM32 board. The Linux computer talks to the boards over [a protocol I designed](/projects/joint-serial-protocol/), which lets gains, limits and loop rate be changed while a joint runs.

<figure>

![Block diagram: a Linux computer with the client library and tools, linked over UART to an STM32 running a trajectory limiter, PID with feedforward, PWM output, encoder correction and safety timeouts, which drives the motor and reads the encoder](../../assets/projects/joint-motor-controller/architecture.svg)

<figcaption>From the Linux tools to the joint. Everything in the two large boxes is my code.</figcaption>
</figure>

<figure>

<video src="/videos/arm-joint-1kg.mp4" poster="/videos/arm-joint-1kg.jpg" width="700" height="620" autoplay muted loop playsinline controls aria-label="A joint on a wooden test stand swinging an arm with a 1 kg weight up and down"></video>

<figcaption>One joint moving 1 kg at the end of a 200 mm arm, about 2 N·m of gravity load.</figcaption>
</figure>

Control is a PID feedback loop at up to 500 Hz. Holding a joint against gravity takes a torque that changes with its angle, so the firmware calculates that torque and the PID only corrects what is left. A trajectory limiter shapes each move to a maximum velocity and acceleration.

Movement limits and safety stops live in the firmware, not on Linux. Linux decides where a joint should go, and the firmware decides how fast it may get there and when to stop, within one control cycle, however busy Linux is. It works like a reflex: you pull your hand off a hot stove before you have thought about it. If the heartbeat from Linux stops for 500 ms, every joint on the board goes to zero effort, and each joint also stops if its own target is not refreshed within 250 ms. I chose those times because a joint cannot do much damage in them, and a working Linux side always answers well within them. A hardware watchdog restarts a hung processor, and the firmware reports why it restarted.

Motors, encoders and comms sit behind interfaces, so the control code runs against mocks on a PC, and one codebase builds for three boards. Unit tests run in CI, alongside cppcheck and clang-tidy.

## Problems I had to solve

### A joint position error of 7.5 degrees

Joints did not move smoothly under load, and a joint told to go to 90 degrees could end up at 83. I compared the encoder with a digital level, a printed dial marked every 3 degrees and a second encoder on the motor side of the gearbox. The error was there every time, including in the sensor's raw output, and an oscilloscope on the I2C lines showed the readings arriving as the chip sent them, so the software was not the cause.

Turning an unloaded joint at constant speed showed an error that repeated every rotation, from the encoder and magnet. The encoder chip has its own gain and offset calibration, and with that done as well as the chip allows, the worst joints were still out by up to 7.5 degrees. The chip's offset correction usually made things worse, so we left it off.

The hardware could not be changed, so the fix had to be in software. A repeating error can be modelled, so I added my own correction on top of the chip's. I had planned a lookup table, but a harmonic fit needs far less data to store or send over UART for each joint, and I wanted to show that a cyclical error could be corrected with a cyclical model. I analysed the first ten harmonics and kept five, because more made little difference and risked overfitting. One calibration run sets the chip's gains, then fits the harmonics by least squares on the Linux side, giving ten numbers per joint (a sine and a cosine for each harmonic) that the firmware applies as it runs. The reference is the motor's own pulses, used as a basic incremental encoder. They are counted before the gearbox, where the motor turns more than a hundred times for each turn of the joint. A final pass in the reverse direction checks that the correction holds both ways.

I developed the correction on a different joint from the worst ones, because its gearbox was sturdier and could turn past a full revolution. On that joint, the error went from 2.5 to 0.3 degrees RMS, and the largest single error from 5.6 to 1.7 degrees. That took no new hardware, and was better than I expected. The worst joints came down to about the same level, though I do not have exact figures for them.

<figure>

![Bar chart to scale: 2.5 degrees RMS error with the encoder chip calibrated, and 0.3 degrees RMS with the harmonic correction added](../../assets/projects/joint-motor-controller/encoder-error.svg)

<figcaption>RMS encoder error on the joint tested, to scale: with the encoder chip's gains set, then with my harmonic correction added.</figcaption>
</figure>

<figure>

![Two plots from one calibration run. Left: raw magnetometer readings form a wide ellipse, and become a circle after gain correction. Right: error against rotor angle, about 15 degrees each way raw, a few degrees after gain correction, and close to zero with the harmonic correction, in both directions](../../assets/projects/joint-motor-controller/calibration-run.png)

<figcaption>One calibration run on one joint, starting from an encoder with no calibration. Left: the magnetic field the encoder chip measures, X against Y in mT, from an ellipse to a circle once the chip's gains are set. Right: error in degrees against rotor angle, raw, with the chip's gains, and with my harmonic correction forwards and in reverse.</figcaption>
</figure>

I also tested whether my correction could replace the chip's own calibration on joints that cannot turn a full revolution. With about 120 degrees of movement, a partial gain correction plus the harmonics came close to the full result. That stayed an investigation.

### A motor that ran at full power after a crash

Sometimes, after a microcontroller crash, a motor drove at full power for about two seconds and ignored every stop command. That could shatter a gearbox.

The motor driver reads a low input as full power. When the processor restarts, the PWM timer starts at zero duty, which holds the pin low. The software corrected for the inverted input, but only once the application was running, about two seconds later, after it had probed the encoders. Until then the motor ran at full power.

Switching the power off and on hid it. From a cold start, the 24 V motor supply came up more slowly than the processor, so at most the motor twitched. On a warm restart the 24 V supply was already on.

<figure>

![Timing diagram comparing a cold start, where the motor supply is still rising while the PWM pin is low, with a warm restart, where the supply is already on and the motor runs at full power](../../assets/projects/joint-motor-controller/pwm-fault.svg)

<figcaption>The same start-up on a cold start and a warm restart. Only the motor supply differs.</figcaption>
</figure>

Software stops could not help, because the software was not running yet. I moved the inversion out of the software and into the timer's output polarity, so zero duty means off from the moment the timer starts, on every board.

## Result

The firmware ran the third version of the [life-test rigs](/projects/actuator-life-test-rigs/). The robot design later moved to off-the-shelf CAN motors, so it was not used on the robot.

## What I would change

- Move it onto FreeRTOS. I designed the split into tasks but did not implement it.
- Lower the joints safely when the link is lost. Today they go to zero effort with no braking. Better would be to lower them slowly to a safe position, then remove power.
- Keep configuration on the board, so Linux does not have to send it again after a reset.
- Make static analysis block a merge. cppcheck and clang-tidy run in CI but only report.
