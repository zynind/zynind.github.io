# Design direction

Reading this as: a personal portfolio for hiring managers and research collaborators, in the language of anime background art and production sheets. Dial: ENERGY 3 / RHYTHM 3 / MOTION 2.

## Idea

An anime film opens on a place before it shows a person. This site opens on an oil palm block in South Kalimantan: big summer cumulus, the Meratus hills, one tree, one person holding up a phone. The fruit bunches get boxed and graded, which is the actual work. The scene is original artwork drawn in code (`lib/scene.mjs`); no existing character, show or studio artwork is used.

The case studies are laid out as a storyboard sheet (picture, action, notes), because they are one real sequence: label the tree, count its bunches, serve the model.

## Colour

| Token | Day | Night | Reason |
|---|---|---|---|
| sky | `#1b5fbf` | `#0d1546` | The top of the painted sky; hero ground and links |
| paper | `#f4f9fd` | `#0c1230` | Cloud white by day, night sky by night |
| ink | `#12234a` | `#e9eefc` | Navy line colour, as in cel line art; never pure black |
| leaf | `#17694a` | `#6fcf9f` | Palm fronds; secondary surfaces |
| ripe (accent) | `#d8431f` | `#ff8a5c` | Ripe bunch; primary action only |

B1 to B4 (`#e8502b`, `#f0a63a`, `#a9bf3f`, `#3f9a63`) are data colours for ripeness grades. They appear only where a grade is shown.

## Type

- Display: Dela Gothic One. A Japanese poster face, used the way a title card is: few words, large, flat colour.
- Text: Zen Kaku Gothic New (400, 500, 700). Same type culture, calm at reading size.
- No monospace labels, no tracked uppercase labels.

## Layout

- Hero: full-bleed scene, title set in the open sky on the left, tree on the right.
- Demo: a working tool, wide.
- Storyboard: ruled sheet with picture, action and notes columns. Stacks on phones.
- Other sections are lists and tables sized to their content, not card grids.
- Left aligned throughout. Corners: 4px on controls, 0 on pictures and sheets.

## Motion

- The scene moves like a held anime shot: clouds drift, fronds sway, boxes lock onto bunches once. A visible pause button stops it. `prefers-reduced-motion` shows a still.
- The theme switch changes the scene from day to night. That is the one showpiece transition.
- Nothing else animates on scroll.
