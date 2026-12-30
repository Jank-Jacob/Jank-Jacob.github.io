---
title: Raised braille from a desktop inkjet printer
summary: Final-year research on printing raised braille with a low-cost inkjet. I wrote Python that controlled the printer directly, layer by layer.
period: "2023"
featured: false
order: 32
tags: [mechanical, software, embedded]
highlights:
  - "Printed slightly raised dots with an ordinary inkjet, but not a practical braille page"
  - "I reverse engineered the printer commands and wrote all of the Python"
  - "We found out why it fell short: the inks reacted inside the printer, or were too thick to print"
role: Printer hardware and software
team: Two students, supervised
tools: [Python, Epson ESC/P2, Rheometer, Profilometer]
myPart:
  - Most of the printer work
  - Reverse engineered the Epson ESC/P2 commands the printer used
  - Wrote all of the Python code, from English text to the commands sent to the printer
othersPart:
  - My project partner did more of the chemistry
  - The method of capturing the printer's commands follows Waasdorp et al. (2018)
  - The reactive ink approach follows Lewis et al. (2021)
cover: ../../assets/projects/braille-printer/braille-dots.jpg
coverAlt: Rows of small white raised dots on black paper
videos: []
draft: false
---

## Result

The printer could make slightly raised dots, but not a practical braille page. The dots in the photo took 50 passes, with the paper fed through by hand each time. Printing the layers automatically failed because the two inks reacted inside the printer. A UV-curing ink was too thick to print, and thinning it lost the dot height.

## The problem

Low-volume braille printers typically cost more than US$1,800. A desktop inkjet can cost as little as NZ$50. We tested whether an ordinary inkjet could build up raised dots, with a target cost under NZ$500.

We tried two kinds of ink. The first was a pair of solutions, calcium chloride and ammonium sulphate, that react to form solid gypsum. The second was an ink that hardens under UV light. Both need many layers printed on the same spot, which a normal printer driver does not allow.

## Controlling the printer

A published paper showed how to capture the commands sent to an Epson printer. There were several guides to the commands themselves, but they were out of date, contradicted each other and were wrong in places. Our printers had also dropped some documented features, including moving the paper backwards and printing text directly, so everything had to be sent as an image.

I reverse engineered what the commands did on our printers, then wrote Python to generate my own, so the printer could print over the same place repeatedly. A line of braille fits within the height of the printhead, so each layer went down without moving the paper.

The script converted English text to braille, turned the braille into dot shapes and wrote the print file. It also controlled the ratio of the two inks and made each layer smaller than the last, to round off the dot.

<details>
<summary>How the print files work</summary>

An Epson print file has a header, a set of ESC/P2 commands and a footer. I captured a real print file, kept its header and footer, and generated the commands between them.

- **Dots.** Each pair of bits is one dot on the paper: none, small, medium or large. Rows are compressed with run-length encoding.
- **Layers.** Sending a horizontal move between images, with no vertical move, prints the next image over the last one.
- **Dot shape.** Six sets of braille dots with shrinking diameters were used in turn as the layers built up.
- **Waiting.** ESC/P2 has no delay command, but the ink needed time to react or cure. I made the printer place single tiny drops in the page margins, which kept the head moving until enough time had passed.

</details>

## Why it failed

### The paper only moves one way

The colour nozzles sit in a line along the direction the paper travels. Once yellow had printed over cyan, the paper could not go back for another layer of cyan. Black sits beside the colours, so I moved one solution into the black tank.

### The inks met inside the printer

That move caused the next problem. The printer wipes its head sideways, which dragged one solution into the other. Both were also drawn through the same pump. They reacted and formed solid material in the nozzles and the pump seal, until the pump could no longer draw ink.

<figure>

![Two microscope photos of the pump seal, the first with open pores and the second filled with white crystals](../../assets/projects/braille-printer/pump-before-after.jpg)

<figcaption>The pump seal when clean (left) and the day after the solutions reached it (right).</figcaption>
</figure>

### The UV ink was too thick

The UV ink measured 19.08 mPa.s on a rheometer. We took the printer's limit as 5 mPa.s, the rating of its own ink. Reaching that took about 50% isopropanol, and dot height dropped from about 400 to about 50 micrometres.

<figure>

![Chart of dot height against position, with the peak falling as the ink is diluted](../../assets/projects/braille-printer/dot-profiles.png)

<figcaption>Profiles of cured dots at each dilution, measured with a profilometer.</figcaption>
</figure>

One printer also stopped working during the tests. We did not find the cause.

## What I would change

I would go back to an HP printer. We tried one early on, but I understood its command language much better after learning Epson's. On the HP printers I looked at, the nozzles are part of the cartridge. A blocked set could be replaced, and the black and colour inks are mechanically separate. The pump or cleaning system might still need changes.

We also considered using the same method to print flexible circuit boards, including passive components. The ink would have taken too long to arrive from Japan.
