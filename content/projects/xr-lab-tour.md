---
title: XR Lab Tour
order: 2
role: Extended reality
summary: An interactive handheld augmented reality tour of the Georgia Tech XR Makerspace, built with Unity, AR Foundation, and ARKit.
---
XR Lab Tour is a handheld augmented reality tour of the Georgia Tech XR Makerspace. It is for visitors who are new to the space and want to find equipment, reach it by a safe path and understand what it does without asking a staff member at every stop. The idea was to explore XR with XR.

A visitor holds an iPad up to the real lab. The screen shows the room through the camera and adds guidance and station information in place. The guided tour covers eight stops: the headset cabinet, SenseGlove Nova 2, Ultimaker 3D printers, an omnidirectional treadmill, a TRX V2 racing simulator, a UR7e robot arm, TurtleBot 4s and a Unitree Go2 robot dog.

[Watch the short teaser video](https://www.youtube.com/watch?v=Qb8n1RlFBlY)

[View the source on GitHub](https://github.com/bhaynes215/XR-Lab-Tour)

## My role

I built this with Aneesh Gupta in Unity, using AR Foundation and ARKit. I built the mobile tour management and the INFO interaction. I also tested navigation and corrected routes around tables and arrival at assigned stops. Aneesh built the mobile setup, information cards and arrow guidance, and added touchscreen input and revised wayfinding, table mapping and barrier marking.

We built it for ISYE 4803: XR for Engineering. We are continuing the project and working toward deploying it for real users.

## How it works

A visitor scans a START sign to align the digital map with the room, then chooses all eight stops or builds a custom tour. A large turn arrow and a floor trail show the way, with the next stop and remaining distance on screen. On arrival, a chime plays and a safety-first card opens with a short 3D animation of the equipment.

The hard part was registration, which means lining the virtual map up with the real room. Our first prototype ran on a Quest 3 and used a taped X and a fixed starting direction. At the treadmill, 27 feet away, a one-degree orientation error moved the virtual target by about 14 centimeters. We moved to iPad augmented reality with printed QR signs. The first two signs a visitor scans improve the heading, and scanning a station sign realigns the room locally if it drifts.

Staff map the room before any visitor arrives. They mark tables and barrier edges, place connected waypoints on the floor and set a standing point at each stop. Routes use a shortest-path search over those waypoints and skip links that cross mapped tables.

## What changed

The Quest 3 prototype showed that a visitor could follow an AR arrow to the treadmill. It also showed why one starting orientation was too fragile in a furnished room. A small rotation became a visible position error, a direct line to the machine could pass through a table, and labels competed with the real equipment for attention.

Four rounds of testing shaped the final design. A treadmill card appeared 2.7 meters high, so we added a camera reference to preview it. A marker missed the real machine, so we re-measured the stop and added QR signs. A route cut through pillars, so we added staff tools for marking barriers. A visitor could reach equipment without entering the arrival zone, so we moved standing points to where people naturally pause.

Marking barriers taught me the most. Defining an obstacle in software was easy, but measuring it and placing it consistently in a real room took work. That turned staff setup from background preparation into an essential part of the system.

One first-time visitor who was not a developer completed a full tour without verbal help. That is encouraging, but it is one person. We did not record completion times, error counts or measured alignment offsets, so the tour is not yet proven to be accurate or easy to use in general. Next, I would run more unaided walkthroughs, log where visitors hesitate and measure the offset between each sign and its overlay.
