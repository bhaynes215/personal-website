---
name: "Brennan Haynes"
description: "A light, single-page personal site. A large name and portrait sit above rows that open in place."
colors:
  paper: "#ffffff"
  ink: "#161a18"
  soft: "#555b57"
  edge: "#c5c9c3"
  line: "#dedfdc"
  hover: "#f3f4f1"
  prompt: "#8e280f"
typography:
  display:
    fontFamily: '"Plus Jakarta Sans Variable", system-ui, sans-serif'
    fontSize: "clamp(2.875rem, 7.4vw, 5.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.045em"
  title:
    fontFamily: '"Plus Jakarta Sans Variable", system-ui, sans-serif'
    fontSize: "clamp(2.25rem, 6vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  body:
    fontFamily: '"Plus Jakarta Sans Variable", system-ui, sans-serif'
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  portrait: "36px"
  pill: "22px"
  group: "20px"
  photo: "16px"
---

# Design System: Brennan Haynes

## Overview

Clean, minimal and light. The homepage holds everything: a header with the name, portrait and profile links, then Experience, Projects and Interests as rows that open in place, then About Me and Contact. There is no gym theme. Lifting is one story among seven.

## Colors

Near-black ink on white, with one soft gray for supporting text and two border grays. Photos supply the color. Brick appears only on bracketed prompts for missing information.

## Typography

Plus Jakarta Sans throughout. Bold for names and headings, regular for prose. Sentence case everywhere.

## Layout

From 1000px up, the page is 1200px wide with two columns: section headings on the left and content on the right, in a 1:3 split. Headings stay in view while a long section scrolls. Story and section pages use the same split. Below 1000px, headings sit above their content in one column. The header stacks at 700px and below. Prose stops at 720px and photo rows use the full content width.

## Components

- **Top bar.** "BRH" on the homepage, where the full name sits just below. The full name on every other page.
- **Rows.** Native `<details>` elements, so they need no client code. Title and logo on the left, role and status on the right. The plus turns into a close icon.
- **Pills.** Bordered links to GitHub, Instagram, LinkedIn and the résumé, at least 44px tall.
- **Photos.** Put several images in one Markdown paragraph to place them side by side. They keep their original shape and share one height. Four sit in one line and pair up on phones. Five split into two and three. Seven make a collage: two, three, two. On phones the first of the middle three takes a full line.
- **Portrait.** The first photo in `content/about.md`.

## Do's and Don'ts

- **Do** use rounded corners with thin visible borders.
- **Do** give Experience, Projects and Interests the same row treatment.
- **Do** keep motion to opening a row, and turn it off for reduced motion.
- **Don't** add shadows, gradients or decorative color.
- **Don't** add navigation beyond About Me and Contact without a clear need.
