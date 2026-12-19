---
title: Self-built CNC router
summary: An open-source PrintNC v3 router, built with my VEXU team, that cut the aluminium structure of our 2023 and 2024 robots.
period: 2022 to 2024
featured: true
order: 2
tags: [mechanical, manufacturing]
highlights:
  - "With 3D-printed parts, it made almost all of the structure of our 2023 and 2024 robots"
  - "Frame started in late October 2022, and testing by early January 2023"
  - "I did all of the CAM and ran the machine"
role: Builder, CAM programmer and operator
team: Assembled with the VEXU team
tools: [SolidWorks, HSMWorks, GRBL]
myPart:
  - Paid for the machine and sourced every component
  - Assembled it with my VEXU teammates
  - Did all of the CAM, in HSMWorks inside SolidWorks
  - Ran the machine, mostly on 6061-T6 aluminium sheet
othersPart:
  - The machine design is PrintNC v3, an open-source project
  - Jason, Jouveer and Ethan helped assemble it
  - Teammates wired the control cabinet
  - Jason designed the flywheel plates and the encoder wheel plates
cover: ../../assets/projects/cnc-router/router.jpg
coverAlt: The finished CNC router, a blue steel frame with a water-cooled spindle, on a workbench
videos: []
draft: false
---

## Result

Together with 3D-printed parts, the router made almost all of the structure of our 2023 and 2024 VEXU robots. That included chassis panels, cross bracing, flywheel plates, roller towers and mounting plates. By the middle of February 2023 I could leave it cutting with little supervision.

<figure>

![Aluminium chassis panels, cross braces and a plate engraved with the team name, laid out on the floor](../../assets/projects/cnc-router/chassis-parts.jpg)

<figcaption>Chassis parts for both 2023 robots, February 2023.</figcaption>
</figure>

I also made a few parts for custom cars, including intake manifolds and gaskets. The thickest was an [aluminium intake adaptor](/projects/intake-adaptor/), machined on both sides.

## Why build one

VEXU did not allow parts cut by outside services such as SendCutSend, so the team had to do its own machining. There were simpler ways to get aluminium parts, but I wanted to build a machine and learn to run it.

The estimate had doubled from $3,000 to $6,000 by the time I committed to it in September 2022. We started on the steel frame at the end of October and were testing at the start of January.

It has a 2.2 kW water-cooled spindle, a 970 x 610 mm work area and GRBL control.

<figure>

![The router spindle above an aluminium plate, with a finished plate and chips on the bed](../../assets/projects/cnc-router/cutting-baseplate.jpg)

<figcaption>Machining the flywheel baseplates. A wider pocketing stepover, 3 mm instead of 1.2 mm on a 6 mm end mill, saved 25 minutes.</figcaption>
</figure>

## Problems I had to solve

### Reaming with a spindle that is too fast

The wheel bearings needed accurate 3/8 inch holes. Reaming aluminium at that size wants about 1500 to 2500 RPM, and the spindle cannot run below 6000. I cut the holes slightly undersize on the router and we finished them with a reamer in a hand drill.

<figure>

![A hand drill holding a reamer, resting on machined aluminium plates](../../assets/projects/cnc-router/hand-reaming.jpg)

<figcaption>The reamer and the panels it was used on.</figcaption>
</figure>

### Features on both faces

The inner drive panels needed bearing flanges on the face a 3-axis machine cannot reach. I compared flipping the part with a screw joint, plastic bushings and leaving the flanges out, and chose to flip it. The risk was losing alignment, so I set zero again from 7 mm holes already drilled through from the first side.

### Cuts that were 1.5 mm too shallow

Drilled holes were not breaking through the sheet, although the Z zero looked correct.

<details>
<summary>How I found the cause</summary>

I first increased the drilling depth, which hid the problem. When the pockets also came out shallow, I went back through the settings. The control software showed the lowest point of the program at -0.12 mm, which was 1.5 mm higher than the CAD model said it should be.

The CAM origin was set to the middle of the stock height instead of the top. The software was treating zero as halfway down the sheet, while I was setting zero on its surface. I corrected the origin and cut the pockets again at the right depth.

</details>

### Too much time spent on setup

Zeroing and tool changes took a lot of the time on each part, so I started cutting several parts in one job.

<figure>

![Six small aluminium plates with triangular cut-outs, cut from one sheet and still screwed to the MDF bed](../../assets/projects/cnc-router/six-plates.jpg)

<figcaption>Six plates cut from one sheet, held by screws through their own holes. Jason designed them for sprung, unpowered tracking wheels with encoders, to measure the position of the robot. I did the CAM and machining. We left them off the robots because we were short of time and space.</figcaption>
</figure>

<details>
<summary>Cutting four chassis panels at once</summary>

The panels were almost as tall as the stock, so a small alignment error would have cut off part of a panel. I squared each sheet to the machine, measured its position with callipers and moved the parts in the CAD model to match before writing the CAM.

<figure>

![Four aluminium sheets screwed to the MDF bed of the router](../../assets/projects/cnc-router/four-panels.jpg)

<figcaption>Four sheets positioned for one job.</figcaption>
</figure>

</details>

## What I would change

**Workholding.** Parts are screwed down to an MDF bed. That works for sheet, but bolting each part down is slow. I would give part of the bed T-slots and a fixed vice, or replace the MDF completely. That may also make it possible to use a lubricant.

<figure>

![An aluminium plate held to the MDF bed with screws, with slots cut into it and loose chips around it](../../assets/projects/cnc-router/screwed-to-mdf.jpg)

<figcaption>The current method: screws into MDF, with chips left on the bed.</figcaption>
</figure>

**Chips and dust.** At the moment someone holds a vacuum next to the cut. Aluminium and wood need different fixes. For aluminium I plan an air blast switched by a solenoid, and later a mist lubricant. For wood and MDF I plan a shroud with a vacuum connection. An enclosure would keep the chips in.
