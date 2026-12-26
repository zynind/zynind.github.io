# Design direction

A personal portfolio for hiring managers and research collaborators. It should feel like a well-hung exhibition: real photographs, one typeface, a lot of room, and detail only when asked for.

## Idea

The page is one day at the plantation. It opens in morning light on the research problem itself: one real oil palm from SawitMVC, photographed from four sides, has 16 boxes but only 7 bunches. Scrolling gathers the 16 cut-outs into 7 piles. The sky then turns gold, peach and lilac behind the work, and the page ends at night.

## What the research said

- People judge a page within 50 ms, and prefer low complexity in a familiar layout (Tuch et al. 2012, Google Research). So: name top left, navigation top right, work, papers, about, contact.
- White space reads as prestige and trust (Pracejus, Olsen and O'Guinn 2006). So: wide margins, no cards, no boxes around content.
- Reviewed personal and studio sites (Paco Coursey, Emil Kowalski, Louis Paquet, Rauno Freiberg, Pentagram, Instrument and others) use one or two families, few sizes, a neutral ground and large real images. So: one family, one accent, method details behind "How I built it".

- Scrolljacking disorients people, most of all when it is long, changes the scroll direction or runs on a phone (Nielsen Norman Group, 2023). So: one pinned scene, about one screen of scrolling, normal scroll speed and direction, not pinned on phones, and a header that comes back when scrolling up.
- In scroll stories that work, scrolling back also makes sense (DappaSol's review of 13 sites). So: the scenes follow the scroll position both ways, and each shows something about the project it belongs to.

## Colour

| Part | Sky light | Sun light | Sky dark | Sun dark |
|---|---|---|---|---|
| Opening | `#d6e9ff` | `#fff3b8` | `#0d1538` | `#1d2d69` |
| Work | `#f4f9ff` | `#ffe680` | `#0a1130` | `#1b2a63` |
| Software | `#ffedc7` | `#ffc861` | `#151639` | `#2c2d6d` |
| Papers | `#ffdccb` | `#ffb08c` | `#1d1640` | `#3b2a6b` |
| About | `#e4dcfb` | `#f9b3c4` | `#141237` | `#30255f` |

Ink `#10214d` (dark `#eef2ff`), accent `#1c3fc4` by day and `#ffbe6b` by night, ripe fruit `#ff6b2c` for the weak number and the picked bunch, night `#0f1a45` for the detector and the footer. Text keeps at least 5:1 on every sky and every sun.

B1 to B4 colours are data colours and appear only in the detector.

## Type

Ysabeau Office, one variable family. Garamond proportions without serifs: formal at 300 in large sizes, plain at 400 in text, with lining figures for results. Sizes: 17, 20, 24, 28 px, then the two display sizes.

## Layout

- Three-column grid on wide screens; headings hang in the first column for Papers and About.
- The opening photos run edge to edge. Everything else keeps the margin.
- Corners: 2px on controls, 0 on pictures. No shadows.

## Motion

`app/motion.js`, with anime.js 5 (`createTimeline`, `onScroll` with a smoothed `sync`, `splitText`).

| Scene | What it says |
|---|---|
| 16 cut-outs gather into 7 piles, the count follows | What the research solves |
| The detector opens from a box | A detection being drawn |
| Accuracy bars grow, numbers count up | The gap between 96.1% and 71.6% |
| Boxes are drawn on the API photo in order of confidence | What the model returns |
| Three projects are dealt from one stack | The card game above them |
| The first lines of About fill in while read | Reading pace |
| Sky, sun, then moon and stars | Where you are on the page |

The markup is the finished state. Without JavaScript or with reduced motion nothing moves and nothing is missing. Nothing loops.
