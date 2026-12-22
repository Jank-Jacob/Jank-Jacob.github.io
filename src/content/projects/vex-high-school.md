---
title: High school VEX robots
summary: Won the Excellence Award at NZ Nationals 2020 and reached a division final at the 2019 World Championship. I wrote all of the code.
period: 2017 to 2020
featured: false
order: 20
tags: [controls, software, mechanical]
highlights:
  - "Won the Excellence Award at NZ Nationals 2020"
  - "Division finalist at the 2019 VEX World Championship, with a new robot on electronics we had not used before"
  - "I wrote all of the code, including my own PID and motion profiles"
role: Team founder, programmer, designer, builder and driver
team: Two people, team 8757C
tools: [RobotC, PROS, C++]
myPart:
  - Founded the team in 2017
  - Wrote all of the control code and autonomous routines
  - Did a lot of the design and about 70% of the building
  - Drove the robot in competition
othersPart:
  - Jackson, my teammate, did the rest of the building, helped test the robots, and pointed out the holes in my ideas.
videos: []
draft: true
---

## 2018 to 2019, Turning Point

Turning Point was played two against two. Teams shot balls at flags, flipped caps and parked on platforms.

After Nationals in February 2019, we built a new robot for the World Championship in about six weeks. VEX had moved to its new V5 system, so the motors, electronics and programming language were all new to us. Most of our competitors had used V5 for most of the season. Our V5 brain was also faulty and had to be sent back, which left less time to test.

The rules allowed eight motors, down from the twelve we were used to. I used four for the drive, and one each for the ball pickup, the catapult, the ground cap flipper and a mechanism that knocked caps off posts. The cap flipper also fired a ram.

### Scoring from behind the flags

Matches started with a 15-second autonomous period. Most teams scored the flags their opponent held, then shot at the middle two. Both robots on a side often went for the same flags, and whoever shot last held them.

My robot started at the back of the field. After it flipped its second cap and picked up two balls, it already faced the flags the opponent was likely to have scored. It hit the back of each flag to swing it round, instead of shooting the target on the front. The shot was short and fast, and the opponent was unlikely to flip the flag back in time. It was worth a swing of about 8 points, against 4 for the middle flags.

One cap flip was inconsistent, so the score varied by about 2 points between runs. I accepted that in return for the 8 points.

We reached the final of our division. It is one of the robots I am most proud of.

## 2019 to 2020, Tower Takeover

Tower Takeover was a game of collecting cubes and stacking them in scoring zones. Our robot carried its cubes in a tray at the back.

I wanted a better response from the drive than the built-in PID gave, so I wrote my own trapezoidal motion profiles with feedforward. A proportional controller kept the two sides of the drive in step.

A full tray weighed down the back of the robot and lifted its front wheels. That changed the effective wheelbase during a match, so turns were less clean than I wanted. Most of the autonomous driving was in a few straight lines.

We won the Excellence Award at NZ Nationals 2020, and went out of the tournament in the round of 16. The World Championship was cancelled that year because of COVID.

Before it was cancelled, I had started improving the robot for it. The hook mechanism had its own motor, so I changed it to be driven by the motor that moved the tray.

## What I would change

On both robots, I would put more time into programming and driver practice.

On the 2020 robot, I would also make the wheelbase more stable, and design a stiffer tray that was lighter if possible.
