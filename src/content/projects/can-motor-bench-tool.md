---
title: One bench tool for our CAN motors
summary: Replaced a separate program for each motor brand, some Windows-only, with one Linux tool for all of them, through four kinds of USB-CAN adaptor.
period: "2026"
featured: false
order: 31
tags: [software, embedded, controls]
highlights:
  - "One tool for five motor brands and their different CAN protocols"
  - "Bench tests found a misreported status bit, an adaptor that replies one request late, and a motor timeout too short for Linux"
role: Design and hardware testing
team: Solo, at Clutterbot
tools: [Python, SocketCAN, CANopen, Flask, Debian packaging]
myPart:
  - Designed one driver interface for every motor, with a simulator for each
  - Wrote the protocol notes from each maker's manual
  - Tested it on the bench with real motors and adaptors, and fixed what the tests found
  - Reviewed every change. Much of the code was AI-assisted, to get a working tool quickly
videos: []
draft: false
---

## The problem

Each motor brand came with its own setup program. Some ran only on Windows, others were one-off Linux packages, and each needed a particular USB-CAN adaptor. Testing a motor meant finding the right program, the right adaptor and often the right computer.

## What I built

One Linux tool, with a browser interface and a command line, that supports every motor we used:

- **Five motor brands.** One uses CANopen, and four use their maker's own protocol. Each motor model is a driver behind the same interface, so the browser page and command line work the same for every motor.
- **Four kinds of adaptor,** whether they use the Linux SocketCAN interface, a serial line or their own USB protocol, plus a virtual bus for testing. Any motor works through any adaptor that supports request and reply.
- **A simulator for each motor,** so the tool can be tested without hardware.
- **A Debian package,** so it installs like the rest of the robot software.

<figure>

![Five motor drivers on the left and five CAN adaptor types on the right, all connected through one motor interface with a browser UI, command line and simulators](../../assets/projects/can-motor-bench-tool/architecture.svg)

<figcaption>The tool's structure: motor drivers, the shared interface and the adaptors.</figcaption>
</figure>

<figure>

![The bench tool in a browser: connection settings, live status readings, velocity controls, and plots of position, velocity and torque](../../assets/projects/can-motor-bench-tool/ui-simulator.png)

<figcaption>The browser interface, streaming a velocity command to the built-in simulated motor. Some details are covered.</figcaption>
</figure>

## What hardware testing found

- **A status bit that does not behave as the manual says.** On one drive, the bit that reports "homed" read clear after every move, so the tool decided the drive had lost its home position. The tool now ignores that bit, and only treats the home position as lost when the drive stops answering.
- **An adaptor that answers one request late.** One adaptor's firmware delivered each reply after the next request, so it can only be used for listening, not for request and reply.
- **A timeout set too low.** One motor shipped with a 10 ms communication timeout, too short for Linux, which is not a real-time system. Through a serial-line adaptor especially, replies often missed it. We standardised on 50 ms, and the tool keeps an enabled motor fed so it never times out while in use.

## Result

The tool ran one to three motors of four of the five brands on the bench. The fifth has only run against its simulator. It was also used to operate the robot itself, one motor at a time.

## What I would change

- Switch between motor types without disconnecting and reconnecting.
- Recover cleanly when a serial connection drops, including stopping the tool while the link is down.
- Find why serial-line adaptors sometimes stop appearing as devices in Linux.
