"use client";
import { useState } from "react";
import { bunches, size } from "../data/tree";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
const PHOTOS = [0, 1, 2, 3];
const TOTAL = bunches.reduce((n, b) => n + b.boxes.length, 0);
const TILT = [-5, 4, 11];

// The markup is the finished state: every cut-out already lies on its pile.
// motion.js moves the cut-outs back onto the photos and lets the scroll position gather them.
export default function TreeWall() {
  const [pinned, setPinned] = useState(null);
  const [hovered, setHovered] = useState(null);
  const active = hovered ?? pinned;
  const bunch = bunches.find((b) => b.id === active);
  const toggle = (id) => setPinned((p) => (p === id ? null : id));
  const hover = (id) => ({
    onPointerEnter: (e) => e.pointerType === "mouse" && setHovered(id),
    onPointerLeave: () => setHovered(null),
  });

  return (
    <div className="harvest">
      <figure className={`wall${bunch ? " picking" : ""}`}>
        <div className="photos">
          {PHOTOS.map((p) => (
            <div key={p} className={bunch && !bunch.boxes.some((b) => b[0] === p) ? "photo out" : "photo"}>
              <img src={`${BASE}/tree/side-${p + 1}.webp`} srcSet={`${BASE}/tree/side-${p + 1}-560.webp 560w, ${BASE}/tree/side-${p + 1}.webp 960w`} sizes="(max-width: 640px) 50vw, 25vw"
                alt={`The same oil palm, side ${p + 1} of 4`} width={size.w} height={size.h} fetchPriority="high" />
              <i className="shade" aria-hidden="true" />
              <svg viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden="true">
                {bunches.flatMap((b) => b.boxes.filter((x) => x[0] === p).map(([, x1, y1, x2, y2]) => (
                  <g key={b.id} className={active === b.id ? "box on" : "box"} {...hover(b.id)} onClick={() => toggle(b.id)}>
                    <rect x={x1} y={y1} width={x2 - x1} height={y2 - y1} pathLength="1" style={{ animationDelay: `${0.3 + p * 0.22}s` }} />
                  </g>
                )))}
              </svg>
            </div>
          ))}
        </div>

        <figcaption className="wrap">
          <p className="tally" aria-hidden="true"><b data-count>{bunches.length}</b><span data-unit>bunches on one tree</span></p>
          <div className="piles" role="group" aria-label="Bunches on this tree">
            {bunches.map((b) => (
              <button key={b.id} type="button" className="pile" aria-pressed={pinned === b.id} onClick={() => toggle(b.id)} {...hover(b.id)}
                aria-label={`Bunch ${b.id}, grade ${b.grade}, in ${b.boxes.length} of 4 photos`}>
                <span className="tray">
                  {b.boxes.map(([p, x1, y1, x2, y2], i) => {
                    const w = x2 - x1, h = y2 - y1, m = Math.max(w, h);
                    return (
                      <img key={p} className="cut" src={`${BASE}/tree/cut/${b.id}-${p + 1}.webp`} alt="" width={w} height={h}
                        data-box={`${p},${x1},${y1},${w}`} data-tilt={TILT[i]} data-shift={i * 7}
                        style={{ width: `${(w / m) * 100}%`, transform: `translate(${i * 7}px, ${i * -5}px) rotate(${TILT[i]}deg)` }} />
                    );
                  })}
                </span>
                <span className="grade">{b.grade}</span>
              </button>
            ))}
          </div>
          <p className="hint" aria-live="polite">
            {bunch
              ? `This ${bunch.grade} bunch shows up in ${bunch.boxes.length} of the 4 photos.`
              : `One tree from four sides: ${TOTAL} boxes, but only ${bunches.length} bunches. Pick one to find it in the photos.`}
          </p>
        </figcaption>
      </figure>
    </div>
  );
}
