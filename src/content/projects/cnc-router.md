---
title: Self-built CNC router
summary: A PrintNC v3 CNC router, built with my VEXU team, that machined the aluminium structure of our 2023 and 2024 robots.
period: 2022 to 2024
featured: true
order: 2
tags: [mechanical, manufacturing]
role: Builder, CAM programmer and operator
team: Assembled with the VEXU team
tools: [SolidWorks, HSMWorks, GRBL]
myPart:
  - Sourced and ordered every component
  - Assembled the machine with my VEXU teammates
  - Did all of the CAM, in HSMWorks inside SolidWorks
  - Ran the machine, mostly on 6061-T6 aluminium sheet and some polycarbonate sheet
  - Designed and machined a few custom car parts, intake manifolds and gaskets
othersPart:
  - The machine is the open PrintNC v3 design. I did not design it.
  - Jason, Jouveer and Ethan helped assemble it.
videos: []
draft: true
---

## The problem

My VEXU team was building fully custom robots. VEXU did not allow parts cut by outside services such as SendCutSend, so all machining had to be done by the team. We used that as an excuse for a bigger project: building our own CNC router and learning to run it.

## What I did

I decided to buy the parts in September 2022, after the cost estimate had doubled from $3,000 to $6,000. I paid for it myself, since the machine was useful to me outside VEX. The team started building it at the end of October 2022, and it was still being tested at the start of January 2023. I ordered every component, and got three quotes for the steel frame. It was my first real experience of component sourcing, which I later used for the VEXU robots.

The machine has a 2.2 kW water-cooled spindle, a 970 x 610 mm work area and GRBL control, and can cut 6061-T6 aluminium. PrintNC claims 0.1 mm tolerance for the design. I have not measured mine.

I was the only person on the team doing CAM, in HSMWorks inside SolidWorks, and I ran the machine. Together with 3D-printed parts, it produced almost all of the structure of our 2023 and 2024 VEXU robots.

Before I moved to Wellington I also made a few parts for custom cars, fewer than five, including engine air intake manifolds and gaskets. For one of these, an aluminium intake adaptor for a performance engine, I measured the engine, designed the part in SolidWorks, wrote the CAM and machined it [?].

## Decisions and trade-offs

The team chose custom machined 6061-T6 aluminium and 3D printing over standard VEX metal. VEX C-channel is a softer 5052 alloy, and its square holes act as stress concentrators and let parts misalign. VEXPro tube had a four to eight week lead time in NZ, which was too slow for our design cycle.

Running the machine raised its own problems:

- **Reaming.** The spindle's minimum speed is 6000 RPM, but a 3/8 inch reamer in aluminium wants roughly 1500 to 2500 RPM. Bearing holes were cut slightly undersize on the router and reamed by hand.
- **Flanges on both faces.** The drive panels needed flanged bearing holes on the side a 3-axis router cannot reach. I compared flipping the part, a screw joint, gluing in bearings without flanges and plastic bushings, and chose to flip the part. I re-zeroed it off 7 mm holes already drilled through from the first side.
- **Throughput.** I set up jobs to cut several parts at once, such as all four remaining chassis panels, to cut down on zeroing and tool changes. Raising the pocketing stepover from 1.2 mm to 3 mm on a 6 mm end mill saved 25 minutes on the flywheel baseplates.

## Result

The router machined both robots' chassis panels, cross bracing, flywheel plates, roller towers and mounting plates, and aluminium flywheel hubs made from plate left over from the build. By February 2023 I could leave it cutting with little supervision.

## What I would change

TODO
