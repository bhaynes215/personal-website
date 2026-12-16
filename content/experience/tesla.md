---
title: Tesla
role: Manufacturing Engineering Intern
order: 2
---
I worked on material flow in manufacturing. My work included simulating a production line for Optimus and looking for ways to improve the manufacturing process.

I was a Manufacturing Engineering Intern in Austin, Texas, from January to August 2026.

## The simulation

I used discrete-event simulation to size the buffer between two stator lines and a high-rate assembly line that was still in design. I measured starvation at the assembly line, aiming for 0%, and ran 20 replications per scenario.

When the result called for a buffer, I asked whether pallets waiting on the conveyance could do the job instead. I gathered pallet and conveyance dimensions, added conveyance capacity as a second factor, and stress-tested the model with downtime and repair times worse than vendor specs.

Across the Optimus motor and actuator lines, redesigning in-line storage and pallet capacities raised projected line efficiency by an average of 8% per line and avoided $350K in equipment spend.

## Time standards and line balancing

I built time standards with BasicMOST for 18 manual production lines and rebalanced the line designs. That cut 6 planned stations ($800K in capital expenditure) and reduced planned headcount by 50 operators ($1.25M in annual operating expense).

## Working with engineers

I worked with manufacturing and controls engineers to turn simulation results into line design changes. I presented the experiment findings to engineering leadership, which secured sign-off on capacity plans for more than 25 lines.

## A self-serve tool

I built and deployed a buffer-sizing simulation tool in Python and SimPy that engineers can run themselves. It replaced a multi-hour manual analysis with a three-minute workflow, and more than 10 manufacturing engineers adopted it.

## What I learned

The existing conveyance was enough to reach 0% starvation, so the buffer wasn’t needed. I learned to question a requirement before accepting it, and to sanity-check every result against simple math first.
