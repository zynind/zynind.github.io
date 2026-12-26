# Design direction

A personal portfolio for hiring managers and research collaborators. It should feel like a well-hung exhibition: real photographs, one typeface, a lot of room, and detail only when asked for.

## Idea

The page opens on the research problem itself. One real oil palm from SawitMVC, photographed from four sides, has 16 boxes but only 7 bunches. Picking a bunch shows it again in the other photos. Everything after that stays quiet.

## What the research said

- People judge a page within 50 ms, and prefer low complexity in a familiar layout (Tuch et al. 2012, Google Research). So: name top left, navigation top right, work, papers, about, contact.
- White space reads as prestige and trust (Pracejus, Olsen and O'Guinn 2006). So: wide margins, no cards, no boxes around content.
- Reviewed personal and studio sites (Paco Coursey, Emil Kowalski, Louis Paquet, Rauno Freiberg, Pentagram, Instrument and others) use one or two families, few sizes, a neutral ground and large real images. So: one family, one accent, method details behind "How I built it".

## Colour

| Token | Light | Dark | Reason |
|---|---|---|---|
| ground | `#ecefea` | `#1a0d14` | Pale lichen, cooler than paper, so the greens in the photos stay true |
| ink | `#24111b` | `#f1eaec` | Skin of an unripe bunch, almost black |
| accent | `#8c1d40` | `#f29ab0` | Ripe bunch; the one button, link underlines, the weak number |
| room | `#24111b` | `#24111b` | Dark ground for the detector and the footer in both themes |

B1 to B4 colours are data colours and appear only in the detector.

## Type

Ysabeau Office, one variable family. Garamond proportions without serifs: formal at 300 in large sizes, plain at 400 in text, with lining figures for results. Sizes: 17, 20, 24, 28 px, then the two display sizes.

## Layout

- Three-column grid on wide screens; headings hang in the first column for Papers and About.
- The opening photos run edge to edge. Everything else keeps the margin.
- Corners: 2px on controls, 0 on pictures. No shadows.

## Motion

- On load the boxes draw themselves once, photo by photo.
- Selecting a bunch fades the others. Theme change crossfades. Nothing loops and nothing animates on scroll.
