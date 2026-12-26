# Portfolio source

Next.js 15 static export.

- `data/site.js`: all project, paper and experience content.
- `app/`: the page, the browser demo and the styles.
- `data/tree.js`, `public/tree/`: the opening tree, from the SawitMVC dataset (CC BY-NC 4.0).
- `DESIGN.md`: colour, type, layout and motion decisions.

```bash
npm install
npm run dev     # http://localhost:3456
npm run build   # static files in ./out
```

To publish, copy the contents of `out/` to the repository root.
