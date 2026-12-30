---
title: Linux image and camera bring-up for a new robot compute unit
summary: Built the Linux image for a Jetson compute module, and fixed the boot races and configuration faults that stopped its cameras and CAN ports working reliably.
period: "2026"
featured: false
order: 29
tags: [embedded, electrical, software]
highlights:
  - "Built our own image from the board maker's source, because the ready-made one lacked drivers the robot needs"
  - "Fixed cameras that failed on some boots, and CAN ports that failed on the first frame"
  - "Fixed a camera driver race and a device tree conflict that made cameras or their trigger hardware disappear"
role: Image build, driver fixes and hardware debugging
team: Robotics software team, at Clutterbot
tools: [Linux kernel, C, Device tree, Bash, Board schematics]
myPart:
  - Built and maintained the Linux image
  - Driver, device tree and I/O fixes for the cameras and CAN ports
  - Hardware debugging from the board schematics
othersPart:
  - The board maker found the root cause of the camera trigger fault, from my reports and a colleague's
cover: ../../assets/projects/jetson-camera-bring-up/camera-race.svg
coverAlt: Timeline diagram of two devices of one camera sharing a link, before and after the lock fix
videos: []
draft: false
---

## The problem

The robot was moving to a Jetson compute module on a third-party carrier board, with several cameras on serial links (cables that carry each camera's video and control) and several CAN buses for the motors. The board maker's ready-made image lacked drivers we needed, and the camera and CAN hardware did not work reliably out of the box.

## Building the image

I built the image from the board maker's published source, so each fix went into one image, at its root cause, and we could still move to the board maker's own image if it later covered what we needed. Two things it needed:

- **Drivers that were switched off.** The board maker's kernel configuration left out the WiFi, USB-CAN and USB-serial drivers the robot needs.
- **Pinned packages.** A plain package install replaced the board maker's kernel with a newer one, which then failed in the bootloader update. The image pins those packages to the board maker's versions.

## Problems I had to solve

### A race that hid cameras at boot

Each camera appears to Linux as four devices, one per stream. On a test unit with four cameras, as few as 11 of the 16 streams appeared on some boots, with I2C errors in the kernel log.

Booting without the desktop, all 16 appeared every time. That pointed at the desktop's media service, which reads every camera's controls as soon as the camera appears. In the driver, each of a camera's four devices had its own lock, and a command to the camera was a write and a separate read, each locked on its own. While one of a camera's devices was still starting, a read from another of its devices could take its reply.

I added one lock per camera, held across a command and its reply. With the fix, all 16 streams appeared on 7 of 7 boots, and restarting the media service 9 times while streaming gave no driver errors.

<figure>

![Two timelines on a shared I2C link. Before: two devices of one camera send commands, then each reads the other's reply. After: one lock for the camera is held across each command and its reply](../../assets/projects/jetson-camera-bring-up/camera-race.svg)

<figcaption>A simplified view of the race and the fix, for two devices of one camera.</figcaption>
</figure>

### A camera model with no colour image

One camera model gave depth and infrared but never colour. The driver had no code for this model, so it set up the camera's serialiser (the chip that sends its data down the cable) the way another model needs. The colour stream then went to an input port the camera does not use.

The camera maker's newer driver handled the model, but needed device tree changes (the description of the hardware that Linux reads at boot) we were not ready to make. I confirmed the cause by writing the two serialiser registers by hand, and got colour at 30 Hz. I backported that setting first, and later moved the image to the newer driver.

### CAN ports that failed on the first frame

The on-board CAN ports stopped working on the first frame. Each frame waited for a response that never came, the transmit buffer filled, and the port reported errors. From the schematic, each port's terminating resistor is switched by a relay driven from an I/O expander, and the relay is active low. The expander starts with every line as an input, so all four terminators were off.

The board maker's device tree had entries for these lines, but Linux never applied them. I checked all ten against the schematic, and seven did not match it, so applying them as written would have broken other ports. I set the terminators from a small service at boot rather than in the device tree. The hardware was still changing, so the compute unit might not always sit at the end of the CAN chain. A service can also be switched off at run time, for development or when a bus has too many terminators, and it keeps changes to the base image small.

<figure>

![Two chains. Before: the expander line starts as an input, the active-low relay stays off, the terminator is disconnected and frames are never answered. After: a boot service drives the line low, the relay turns on and the bus works](../../assets/projects/jetson-camera-bring-up/can-termination.svg)

<figcaption>Why the terminators were off, and the fix.</figcaption>
</figure>

### Cameras that would not trigger together

The cameras take each frame when a shared trigger signal pulses, so every camera's frames line up in time. On one version of the carrier board, a processor pin also wired to that signal was left driving it at boot, holding it low, so the cameras never received a trigger. The board maker found this from my reports and a colleague's, and I checked it on hardware. Two outputs driving one line against each other is close to a short circuit and can damage the hardware. So, unlike the terminators, I fixed this one in the image's pin configuration, which releases the pin before any software runs.

### A trigger generator missing on some boots

The hardware timer that generates the trigger pulse was missing on some boots. Two device tree overlays (add-on changes to that hardware description) both claimed it, and which one won varied from boot to boot. I disabled the one we did not use, and 4 of 4 test boots were good afterwards.

## Result

All 16 streams appeared on every test boot, the CAN ports worked once terminated, and the camera model that had no colour now gives it. The image is the one the [production rigs](/projects/packaged-robot-installs/) flash onto each new robot.

## What I would change

- **Report fixes upstream.** The driver lock, the overlay conflict and the device tree entries affect everyone using this board. I would send them to the board and camera makers.
