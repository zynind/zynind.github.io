"use client";
import { useState } from "react";
import { bunches, size } from "../data/tree";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const PHOTOS = [0, 1, 2, 3];
const TOTAL = bunches.reduce((n, b) => n + b.boxes.length, 0);

export default function TreeWall() {
  const [pinned, setPinned] = useState(null);
  const [hovered, setHovered] = useState(null);
  const active = hovered ?? pinned;
  const bunch = bunches.find((b) => b.id === active);
  const toggle = (id) => setPinned((p) => (p === id ? null : id));

  return (
    <figure className={`wall${bunch ? " picking" : ""}`}>
      <div className="photos">
        {PHOTOS.map((p) => (
          <div key={p} className={bunch && !bunch.boxes.some((b) => b[0] === p) ? "photo out" : "photo"}>
            <img src={`${BASE}/tree/side-${p + 1}.webp`} srcSet={`${BASE}/tree/side-${p + 1}-560.webp 560w, ${BASE}/tree/side-${p + 1}.webp 960w`} sizes="(max-width: 640px) 50vw, 25vw"
              alt={`The same oil palm, side ${p + 1} of 4`} width={size.w} height={size.h} fetchPriority="high" />
            <svg viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
              {bunches.flatMap((b) => b.boxes.filter((x) => x[0] === p).map(([, x1, y1, x2, y2]) => (
                <g key={b.id} className={active === b.id ? "box on" : "box"}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(b.id)} onPointerLeave={() => setHovered(null)} onClick={() => toggle(b.id)}>
                  <rect x={x1} y={y1} width={x2 - x1} height={y2 - y1} pathLength="1" style={{ animationDelay: `${0.3 + p * 0.22}s` }} />
                </g>
              )))}
            </svg>
          </div>
        ))}
      </div>
      <figcaption className="wrap">
        <p aria-live="polite">
          {bunch
            ? `Bunch ${bunch.id}, grade ${bunch.grade}, shows up in ${bunch.boxes.length} of the 4 photos.`
            : `One tree from four sides: ${TOTAL} boxes, but only ${bunches.length} bunches. Pick a bunch to find it in the other photos.`}
        </p>
        <div className="picker" role="group" aria-label="Bunches on this tree">
          {bunches.map((b) => (
            <button key={b.id} type="button" aria-pressed={pinned === b.id} aria-label={`Bunch ${b.id}`} onClick={() => toggle(b.id)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(b.id)} onPointerLeave={() => setHovered(null)}>{b.id}</button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}
