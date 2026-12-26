---
title: Tesla
role: Manufacturing Engineering Intern
order: 2
logo: /media/logos/tesla.png
---
I worked as a Manufacturing Engineering Intern on Tesla’s Production Optimization team in Austin, Texas, from January to August 2026. My work included simulating and optimizing production lines that were in design (known as a “design-side IE”) and developing digital tools that assisted with manufacturing.

## Simulation engineering

I used discrete-event simulation to size buffers, optimize pallet quantities, and route material flow. The tool I mainly used was FlexSim, but occasionally I would use coding agents to make simulations with SimPy or Salabim (both were Python simulation libraries).

## Time standards and line balancing

I built time standards using BasicMOST for manual production lines and also would rebalance them. In total I cut around $1 million each in CapEx and OpEx over my seven-month term through optimizing work content on manual lines.

## Cross-functional collaboration

I worked with other engineers to turn simulation results into business cases for line design changes. I presented the experiment findings to engineering leadership, which secured sign-off on plans for more than 25 lines.

## Self-service digital tools

I built and deployed digital tools using coding agents like Claude Code and Cursor to make other engineers’ lives easier.

For each tool, I treated the engineers I was building for as customers. I started by interviewing them to understand their problems, pinpoint where they were losing time, and see what inputs they already had on hand. From there, I shipped quick prototypes and iterated on their feedback until the tools felt intuitive.

One of my favorites was a buffer-sizing simulation tool in Python and SimPy that engineers without an IE background can run themselves. It replaced a multi-hour manual analysis with a three-minute workflow, and more than 10 manufacturing engineers adopted it.

If I had a little more time I would have finished a great one for sizing AMR motors using duty cycle time. The tool would run a Monte Carlo simulation based on line inputs and return the % of time the lines would operate at the target cycle time. This result would drive purchase decisions for AMR motors that transferred products between the lines.

## What I learned

When you’re thrown right into the fire (Tesla does a good job of this), don’t panic. This is the best time to get onboarded fast if you play your cards right. Asking good questions, understanding big picture reasoning, and exploring stuff on your own is a great way to succeed. Also never spend time twiddling your thumbs. There are always more problems to solve, and maybe those solutions could lead to something cool.

![Brennan and a coworker in hard hats and Tesla safety vests in front of a Cybercab on the factory floor](/media/tesla-cybercab-team.webp)
