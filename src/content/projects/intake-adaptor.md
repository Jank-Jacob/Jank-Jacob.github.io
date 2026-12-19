---
title: Aluminium intake adaptor
summary: An adaptor joining a throttle body to an intake manifold on a custom car. I measured, designed and machined it on my own router.
period: "2024"
featured: true
order: 3
tags: [mechanical, manufacturing]
highlights:
  - "Fitted to a custom car, and it worked"
  - "I did all of it: measuring, design, test prints, CAM and machining"
  - "The first attempt overheated and failed. I found the cause and changed how I cut it"
role: Design and machining
team: Solo
tools: [SolidWorks, HSMWorks, 3D printing, CNC router]
myPart:
  - Measured the engine and designed the adaptor
  - Printed test models to check the fit
  - Sourced the material
  - Wrote the CAM and machined both sides
  - Tapped the holes by hand
cover: ../../assets/projects/intake-adaptor/finished.jpg
coverAlt: The finished aluminium adaptor held in one hand, showing a tapered bore and two sets of bolt holes
videos: []
draft: false
---

## Result

The adaptor was fitted to a custom car and worked. It joins a throttle body to an intake manifold with a different bolt pattern: one face has three bolt holes and an irregular outline, and the other is square with four. It is the thickest aluminium part I have cut on [my CNC router](/projects/cnc-router/). It took three attempts: one that failed, a complete prototype and the final part.

## Checking the fit first

<figure>

![A throttle body resting on an engine, in front of the three-bolt flange of the intake manifold](../../assets/projects/intake-adaptor/engine.jpg)

<figcaption>The throttle body, with the three-bolt flange of the intake manifold behind it.</figcaption>
</figure>

<figure>

![The black three-bolt face of the intake manifold, with an irregular outline around a round opening](../../assets/projects/intake-adaptor/manifold-face.jpg)

<figcaption>The face of the intake manifold that the adaptor had to match.</figcaption>
</figure>

I measured the engine, designed the part in SolidWorks and 3D printed test models to check the fit before cutting any aluminium.

<figure>

![Both sides of a blue 3D-printed test model of the adaptor](../../assets/projects/intake-adaptor/test-prints.jpg)

<figcaption>A test print, showing the two sides.</figcaption>
</figure>

The two bolt patterns sit close together. The three outer holes go right through and are used for mounting. The four inner holes are blind.

## Overheating on the first attempt

The bore is tapered. I did not have a tapered cutter with the right angle, so I cut the slope in very shallow steps with flat end mills. On the first attempt, aluminium welded to the cutter and it gouged the tapered surface.

<figure>

![Close view of a stepped tapered bore with a gouge in its surface](../../assets/projects/intake-adaptor/gouge.jpg)

<figcaption>The gouge in the first attempt.</figcaption>
</figure>

<figure>

![Close view of a carbide end mill in the router with a chipped tip](../../assets/projects/intake-adaptor/chipped-cutter.jpg)

<figcaption>The carbide end mill afterwards, with its tip chipped.</figcaption>
</figure>

The shallow steps were the cause. They left a smoother surface than I expected, but the cutter was making powder instead of chips. Chips normally carry heat away from a cut, so the cutter kept getting hotter the longer it ran.

I started again on a fresh area of the plate. This time I ran the slope for no more than 15 minutes at a time and let the cutter cool in between. That gave me a complete part.

## A prototype, then the final part

I never planned to hand over the first complete part. Cutting aluminium this thick and machining a slope were both new to me, and the part had some imperfections and toolpath mistakes. I treated it as a prototype, corrected the problems and machined a third one, which went on the car.

## Holding the part

The router has an MDF bed and no vice. I started with screws through the spare stock around the part. Once the holes were drilled, I moved the screws into the part's own holes, so it stayed fixed when it was cut free.

<figure>

![The adaptor cut from aluminium plate and held by screws through its own holes, next to another attempt](../../assets/projects/intake-adaptor/first-side.jpg)

<figcaption>An adaptor held by screws through its own holes, with another attempt on the right.</figcaption>
</figure>

## Machining the second side

Both sides needed machining, so the part had to go back on the bed in a known position after it was flipped.

I had designed a flat edge into the part for this. I pushed it against a straight edge that the router had cut into the MDF, which kept it square to the machine. I then jogged the cutter around the part to compare its real position with the one in the CAM. I was ready to move the CAM to match, but the remaining error was too small to measure without a probe.

<figure>

![The flipped adaptor screwed to the MDF bed after its second side was machined](../../assets/projects/intake-adaptor/second-side.jpg)

<figcaption>The second side after machining.</figcaption>
</figure>

## What I would change

I would use a tapered cutter that matches the angle of the bore.
