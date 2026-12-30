---
title: Robot setup, from a week by hand to a few steps in a browser
summary: Cut robot setup from about a week by an engineer to about two hours by a technician, then wrote rigs that set up a blank compute unit from a browser.
period: 2025 to 2026
featured: false
order: 30
tags: [software]
highlights:
  - "Robot setup went from about a week for a trained engineer to about two hours for a technician, not counting camera calibration"
  - "More than 30 full robot installs across the team, including robots wiped and set up again"
  - "Wrote three rigs that take a blank compute unit to installed robot software over one USB-C cable"
role: Install process, packaging, CI and production rigs
team: Robotics software team, at Clutterbot
tools: [Debian packaging, Bash, Python, GitLab CI, ROS 2]
myPart:
  - Moved the first generation's setup onto the company's package system, and wrote and tested the technicians' procedure
  - Built the second generation's meta packages and most of its install scripts
  - Built a CI pipeline that packages my own STM32 firmware as a Debian package
  - Wrote the three production rigs for the latest robots, and reworked how the rig framework runs steps on the robot and connects to it
othersPart:
  - The package repositories and the main CI templates already existed
  - "Colleagues wrote the first install script, the certificate install script and rig, the rig framework, the manufacturing API and the image storage the rigs use"
videos: []
draft: false
---

## The problem

The first generation of robot was set up by hand from a long document. Every repository was built from source on the robot, and certificates and camera calibration were done by hand. It took a trained engineer about a week.

The company already published other software as Debian packages, so I moved the robot software onto the same system.

## What I did

### First generation

I rewrote the setup around the package system. After setting the robot's identity and certificate, the software stack installs as one meta package, with the libraries it needs pinned to the right versions. A meta package pulls in the other packages, so changing what a robot installs means changing one package. Every robot gets the same versioned, tested build instead of compiling its own, which can differ with each machine's compilers and libraries. If two robots on the same version then behave differently, the cause is outside our software, which narrows the search. I wrote the procedure that technicians followed, and had someone with little experience follow each major revision, then fixed the steps they got stuck on.

Some steps stayed manual: one part of the stack was still built on the robot, and camera calibration still needed someone trained.

### Second generation

For the second generation, I built its meta packages and fixed the dependency problems that stopped the whole stack installing from packages. These included two systemd services that kept restarting each other, and a camera SDK that was a git submodule and had to become its own package at a compatible version. I wrote most of the install scripts, which set the robot's identity and hostname and install what it needs, and I tested and fixed the certificate install script. I also built a CI pipeline that builds, tests and packages my [joint firmware](/projects/joint-motor-controller/) as a Debian package, so that boards could be flashed from the robot's own compute unit. The plan was to turn it into a shared template for other firmware, but that was not finished.

### Latest generation

The latest robots run on a Jetson compute module, so setup had to start from a blank module. I wrote three production rigs that an operator runs in order from an Ubuntu workstation, with one USB-C cable to the robot throughout. Each asks a few questions in a browser and automates the rest.

- **Flash.** Downloads the robot's [Linux image](/projects/jetson-camera-bring-up/), writes the factory settings into it, puts it on the module and waits for it to boot. About 30 minutes.
- **Post-flash setup.** Gives the robot its hostname and signed certificate, access to the package repositories, Docker and the workstation's WiFi network, then checks the robot can authenticate with its new certificate. A few minutes.
- **Stack installer.** Records the robot's hardware variant, chooses which release channel it installs from, and installs the robot software and the fixes not yet in the image.

## Result

<figure>

![Three flows. By hand: clone and build all the source, replace system libraries by hand, calibrate and configure by hand, about a week for a trained engineer. Packaged: certificate and identity, install the meta package, set the joint zeros, about two hours for a technician. Rigs: flash the image, set up identity, certificate, WiFi and Docker, install the stack, a few steps in a browser](../../assets/projects/packaged-robot-installs/before-after.svg)

<figcaption>Setting up a robot by hand, from packages and with the production rigs. The two hours does not include camera calibration.</figcaption>
</figure>

Setting up a robot went from about a week of an engineer's time to about two hours, done by a technician, not counting camera calibration. Across the team there were more than 30 full installs, counting robots wiped and set up again for each new version. With the packaged process, a technician could set up a robot alone. On the second generation there were about five installs, and I did four of them myself.

On the latest robots, going from a blank module to a robot with its software installed takes about 30 minutes of flashing and a few questions answered in a browser.

## What I would change

- **Check the robot's state before and after each rig,** so a rig refuses a module it does not recognise and confirms what it leaves behind.
