---
title: Actuator life-test rigs
summary: Test stands that run joint motors and gearboxes until they fail. I built three versions, which ran unattended and reported failures to Slack.
period: 2025 to 2026
featured: true
order: 3
tags: [mechanical, software, embedded]
highlights:
  - "Tests run unattended, and stop themselves when a move fails"
  - "Each failure sends the logs, a clip of the failure and a clip of the test's start to Slack, for comparison"
  - "Traced repeated overcurrent trips to boards assembled with the wrong parts, which doubled the current reading"
role: Rig design, firmware and test software
team: Me, with an intern I managed on the first version, at Clutterbot
tools: [Python, FastAPI, STM32, OBS, SQLite]
myPart:
  - Designed the mounts and weighted test arms
  - Added gravity compensation to the firmware for the first version
  - Wrote the first version's test software with the intern, then rewrote it for the second version
  - Wrote the firmware and interface library for the third version, and moved the rig software onto them
othersPart:
  - An intern I managed wrote much of the test software for the first version
cover: ../../assets/projects/joint-motor-controller/joint-on-stand.jpg
coverAlt: A joint on a wooden test stand, with a disc weight on the end of its arm
videos: []
draft: false
---

## The problem

A robot joint had to survive about 100,000 cycles, worked out from its expected hours of use each day over five years. The most direct way to know whether a motor and gearbox will is to run one until it breaks, and that takes days. Nobody can watch a test for days, so the rig has to stop the test itself and keep enough evidence to show what failed.

## Three versions

| Version | What I added | Why |
|---|---|---|
| First | Mounts, weighted test arms and gravity compensation in the firmware | The PID needed gravity compensation to work under load |
| Second | Rewrote the test software for Ubuntu 24.04, with browser control, remote emergency stop, multi-step test cycles and OBS through its WebSocket API. Fixed a motor error that could crash the rig | Run on any Linux machine and any version of the joint boards, control it remotely, and share videos more easily |
| Third | A complete rewrite of the joint firmware and the library the rig uses to talk to it | One firmware design for both the rig and the robot's joints |

The second version also no longer needed the Jetson compute module the first version ran on. The rigs moved to Raspberry Pis because they were cheap and available, and the same software ran on my laptop.

Fixing the motor error crash had a side effect. Before, a motor error crashed the rig software, the link went silent, and with no heartbeat the firmware stopped the motor. Once the rig kept running, it kept talking to the board, and the [full-power start-up fault](/projects/joint-motor-controller/) on the joint boards showed itself: after a board restart, the rig's stop commands could not reach a board that was still starting up, and the motor kept going.

The third version runs on the [joint firmware](/projects/joint-motor-controller/) I wrote, so every hour on the rig also tested that firmware.

## How it works

<figure>

![Block diagram: a browser and Slack connect to the rig computer, which runs a web server, test runner, logs, video buffer and Slack notifier, and talks over UART to the motor controller driving the motor and weighted test arm, watched by a camera](../../assets/projects/actuator-life-test-rigs/rig-overview.svg)

<figcaption>The rig. The second and third versions share this structure.</figcaption>
</figure>

A test is a list of steps, each a target position, a timeout and a pause, repeated for a set number of cycles. Any number of steps is allowed, so a test can follow the moves the joint makes on the robot.

A step is complete when the joint holds within a tolerance for five readings in a row. If it does not get there in time, the test stops. A slow move means the motor is straining, from heat, wear or a collision. A broken arm or gearbox shows up as a move that never finishes.

Every test logs position, velocity, current and temperature to CSV. OBS keeps a rolling video buffer, and the rig saves a clip of the first minute of each test and another when the test fails, stops or finishes. The rig posts to Slack when a test starts, finishes or fails, and uploads the logs and both clips, so I could tell a broken gearbox from a stall or a software crash without being in the room.

I used OBS because I knew it, it is open source, and its replay buffer already saves the last minute of video on demand. Slack was where the team already worked, so failures reached people where they already were.

A FastAPI server and a browser page add, start, pause and stop tests. The emergency stop for each rig is in software: it disables the motor and tells the firmware to let the joint go limp. Each joint's lifetime cycle count is kept in SQLite, so the count carries on across tests. On the first version, one joint reached the planned 100,000 cycles.

I also added recovery from a controller reset: the rig reconnects, records the test as failed with the reason and reports it. I moved to other work before it was fully tested or merged.

<figure>

![Two charts over 22 seconds. The joint position follows a three-step target between about 6, 57 and 115 degrees, three times. Below, motor current peaks at about 0.45 A during each move](../../assets/projects/actuator-life-test-rigs/test-cycles.svg)

<figcaption>Three cycles from a real run of 150 cycles, from the rig's own logs.</figcaption>
</figure>

## What it found

The joint boards kept tripping their overcurrent limit. The current the motor drew seemed to be about double what the bench power supply showed, so I tested the current sensing more thoroughly. The boards had been assembled at the factory with the wrong components, which gave the sensing amplifiers twice the intended gain.

## What I would change

- Stop a test on current, temperature and the controller's error flags, not only on position.
- After a firmware reset, pick the test up where it stopped instead of failing it.
- Measure backlash automatically, by comparing the motor's own position counts with the joint's absolute encoder. I planned it but did not build it.
- Write tests for the rig software.
