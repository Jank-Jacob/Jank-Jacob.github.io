---
title: Raised braille from a desktop inkjet printer
summary: Final-year research project on printing raised braille with a desktop inkjet printer. I reverse engineered the Epson printer commands.
period: "2023"
featured: true
order: 3
tags: [mechanical, software, embedded]
role: Printer hardware, reverse engineering and software lead [?]
team: Two students, supervised
tools: [Python, Epson ESC/P2, Rheometer, Profilometer]
myPart:
  - Most of the printer work
  - Reverse engineered Epson's printer programming (ESC/P2)
  - Wrote the software that generated ESC/P2 raster commands in Python for programmatic overprinting
othersPart:
  - My project partner did more of the chemistry.
  - The project was supervised [?] (name the supervisor's role, not their name, if wanted)
videos: []
draft: true
---

## The problem

Braille printers are expensive [?]. The project asked whether a standard desktop inkjet printer could be adapted to print raised braille dots.

## What I did

We tried three approaches:

- Manual multi-pass overprinting, building up dot height by printing over the same page several times.
- Programmatic overprinting, using Python to generate Epson ESC/P2 raster commands so the printer laid down repeated passes itself.
- UV-curing ink.

The work included flushing the printer's ink system, a Taguchi experiment of 36 runs on reactant ratios, rheometer viscosity measurements, and profilometer measurements of dot profiles.

## Decisions and trade-offs

TODO

## Result

The result was negative. Manual overprinting made slightly raised dots, but was impractical. Programmatic overprinting failed on colour alignment, on a printer failure whose cause we did not find, and on reactants mixing inside the printer. The UV ink measured 19.08 mPa.s against the printer's rated limit of 5 mPa.s. It needed about 50% isopropanol to get it through the printer, and that dilution lost the dot height.

## What I would change

TODO
