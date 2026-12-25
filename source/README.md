# Portfolio source

Next.js 15 static export.

- `data/site.js`: all project, paper and experience content.
- `app/`: the page, the browser demo and the styles.
- `lib/scene.mjs`: the opening scene, original artwork drawn as SVG.
- `scripts/build-banners.mjs`: flattens the scene into SVG banners.
- `DESIGN.md`: colour, type, layout and motion decisions.

```bash
npm install
npm run dev     # http://localhost:3456
npm run build   # static files in ./out
```

To publish, copy the contents of `out/` to the repository root.
