// Cuts every ground-truth box out of the tree photos: public/tree/cut/{bunch}-{photo}.webp. Needs ffmpeg.
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { readFileSync } from "node:fs";
const { bunches } = await import(`data:text/javascript,${encodeURIComponent(readFileSync("data/tree.js", "utf8"))}`);

mkdirSync("public/tree/cut", { recursive: true });
for (const b of bunches) for (const [p, x1, y1, x2, y2] of b.boxes) {
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", `public/tree/side-${p + 1}.webp`, "-vf", `crop=${x2 - x1}:${y2 - y1}:${x1}:${y1}`, "-quality", "82", `public/tree/cut/${b.id}-${p + 1}.webp`]);
}
