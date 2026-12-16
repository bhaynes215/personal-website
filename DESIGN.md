---
name: "Brennan Haynes"
description: "Time Study pairs a running sequence with a three-part index of work and life."
colors:
  red: "#c32c12"
  prompt: "#8e280f"
  paper: "#f2f2f4"
  ink: "#080809"
  name: "#020203"
  plate: "#e3e3e6"
  caption: "#515154"
typography:
  display:
    fontFamily: '"Inter Tight Variable", "Helvetica Neue", sans-serif'
    fontSize: "16.05vw"
    fontWeight: 860
    lineHeight: 1
    letterSpacing: "-0.006em"
  directory:
    fontFamily: '"Inter Variable", "Helvetica Neue", sans-serif'
    fontSize: "5.23vw"
    fontWeight: 825
    lineHeight: 1.09
    letterSpacing: "-0.04em"
  entry:
    fontFamily: '"Inter Variable", "Helvetica Neue", sans-serif'
    fontSize: "2.87vw"
    fontWeight: 495
    lineHeight: 1.18
    letterSpacing: "-0.04em"
  utility:
    fontFamily: '"Inter Variable", "Helvetica Neue", sans-serif'
    fontSize: "2.035vw"
    fontWeight: 735
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  index:
    fontFamily: '"Inter Tight Variable", "Helvetica Neue", sans-serif'
    fontSize: "12.35vw"
    fontWeight: 805
    lineHeight: 0.99
    letterSpacing: "-0.025em"
  headline:
    fontFamily: '"Inter Tight Variable", "Helvetica Neue", sans-serif'
    fontSize: "clamp(3.3rem, 7.1vw, 10rem)"
    fontWeight: 805
    lineHeight: 0.99
    letterSpacing: "-0.025em"
  title:
    fontFamily: '"Inter Tight Variable", "Helvetica Neue", sans-serif'
    fontSize: "clamp(2.3rem, 5vw, 7rem)"
    fontWeight: 805
    lineHeight: 0.99
    letterSpacing: "-0.025em"
  body:
    fontFamily: '"Inter Variable", "Helvetica Neue", sans-serif'
    fontSize: "clamp(1.12rem, 1.55vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "-0.023em"
  prompt:
    fontFamily: '"Inter Variable", "Helvetica Neue", sans-serif'
    fontSize: "clamp(1rem, 1.15vw, 1.35rem)"
    fontWeight: 520
    lineHeight: 1.4
    letterSpacing: "-0.015em"
spacing:
  gutter: "1.85vw"
  gutter-portrait: "3vw"
  gutter-phone: "4.25vw"
  story-gap: "6vw"
  paragraph-gap: "1.1em"
components:
  mast:
    typography: "{typography.utility}"
    textColor: "{colors.ink}"
  directory:
    typography: "{typography.directory}"
    textColor: "{colors.ink}"
    padding: "2.3vw 0 0"
  entry:
    typography: "{typography.entry}"
    textColor: "{colors.ink}"
  row:
    textColor: "{colors.ink}"
    padding: "clamp(1.65rem, 3vw, 5rem) 0"
  prompt:
    typography: "{typography.prompt}"
    textColor: "{colors.prompt}"
  schedule:
    padding: "1.2em 0"
  workout:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0.6em"
  back:
    textColor: "{colors.ink}"
---

# Design System: Brennan Haynes

## Overview

**Creative North Star: "Time Study"**

Six exposures of one stride run across the page beneath Brennan’s name. A thin line below the image carries three vermilion marks, one for each pair of exposures. The same line and mark reappear at the start of a story.

The cover reads like a print on silver paper. Experience, Projects and Interests share one type scale. Visitors can open any section or go straight to an individual story.

**Key Characteristics:**

- A tightly set name spanning the page
- Monochrome motion studies with soft edges
- Open indexes with equal emphasis on all three subjects
- Fine ink rules crossed by short vermilion marks

## Colors

Cool grays keep the photographs and type on one continuous surface.

### Primary

- **Vermilion** marks registration points, active links, keyboard focus, upcoming status and the selected radio control.

### Secondary

- **Brick** distinguishes bracketed requests for missing information from published prose.

### Neutral

- **Silver paper** fills the page. **Silver ground** sits behind the running sequence.
- **Ink** carries text, rules and arrows. **Black** deepens the cover name.
- **Graphite** sets the explanatory note below the schedule.

## Typography

Inter Tight Variable sets the name and interior titles. Inter Variable sets the cover directory, navigation and prose. Both fall back to Helvetica Neue and then sans-serif. The tokens describe the default desktop layout.

### Hierarchy

- **Display** fits the name on one line with horizontal scaling (0.793). On wide screens the size drops to 15vw and the scale rises to 0.848. Phones split the name across two lines (28vw, 0.84 line height, 0.839 scale).
- **Directory and entry** pair a heavy heading with lighter links. Wide screens use 4.8vw and 2.55vw respectively.
- **Index, headline and title** share tight leading. Long story titles balance across lines.
- **Body** has a 64ch maximum measure. An opening paragraph of plain copy grows to 1.46em at weight 550. A prompt or image in that paragraph suppresses the enlargement.

**The Equal Emphasis Rule.** Give all three sections the same heading weight, link treatment and path to individual stories.

## Layout

The cover fills at least one small viewport height. On desktop the directory columns occupy 38.5%, 32.5% and 29% of the available width to accommodate different heading lengths. The marks align with the centers of the three image pairs.

From 701px up, the cover tightens at aspect ratios of 31:20 and wider. At 5:4 and narrower it gains breathing room. At 9:10 and narrower it stacks the directory and moves each mark to the left edge.

At 700px and below, navigation wraps beneath the identity. The image shows the right half of the sequence. Each section has its own top rule, a right-aligned arrow and a wrapping row of links.

Interior indexes give titles 46% of the row. Stories place a sticky header in the first 40% and prose after a 6vw gap. On phones the title returns to normal flow above the text.

## Elevation & Depth

There are no box shadows. A vertical mask fades the photograph into the page at both edges. With a directory section hovered or focused, a paper overlay at 62% opacity quiets the other two pairs of exposures. The phone crop omits the overlays.

## Shapes

Straight rules and square edges divide the page. The register is at least 2px thick on the desktop cover. Phone sections and interior rows use 1px rules. The diagonal arrow uses a 3.5-unit stroke in a 24-unit square and follows the link color.

## Components

- **Mast and footer.** Plain text links sit at opposite edges. The interior mast links home and adds a 2px rule. The back link rotates the arrow 180 degrees.
- **Directory.** Hover or focus within a section turns its title red and lengthens its mark by 50%. The exposure pairs appear 90ms apart. Reduced motion removes animation and transitions while retaining the focus cues.
- **Index row.** The entire linked row opens the story. On phones the summary moves below the title and the arrow stays alongside the title.
- **Draft prompt.** In article Markdown, surround a standalone request with `{{` and `}}`. The renderer supplies square brackets. Replace the whole prompt with verified copy when available.
- **Sample schedule.** Two native radio labels have a minimum height of 44px. The chosen example shows two time slots with the workout in reverse type. Keep the illustrative caption visible.

## Do's and Don'ts

### Do:

- **Do** give focused links a 3px vermilion outline with a 4px offset.
- **Do** underline links within prose and keep the underline 0.18em below the text.
- **Do** keep missing information explicit with bracketed prompts.

### Don't:

- **Don't** give one project a larger heading than the other entries.
- **Don't** rely on the exposure animation to reveal a link or its meaning.
- **Don't** present the illustrative schedule as a product screenshot.
