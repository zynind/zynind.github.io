// Original anime-style plantation scene, drawn as SVG strings.
// The site stacks the layers (see app/scene.js); scripts/build-banners.mjs flattens them for the GitHub profile.

export const W = 1600;
export const H = 900;

function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => String(Math.round(n * 10) / 10);

export const palettes = {
  day: {
    "sky-0": "#1b5fbf", "sky-1": "#3d8fe0", "sky-2": "#93d0f4", "sky-3": "#e6f6fb",
    "cloud-lit": "#ffffff", "cloud-mid": "#dcecfa", "cloud-shade": "#a9c9ec",
    "hill-0": "#8dbbe0", "hill-1": "#5f9bc4", "hill-2": "#3f8292",
    "field-0": "#5fae6a", "field-1": "#3d9157", "field-2": "#237046",
    "frond-lit": "#58b35c", "frond": "#2f8a4d", "frond-dark": "#175c40", "rachis": "#8fc968",
    "trunk": "#7a5a45", "trunk-dark": "#523c36", "trunk-lit": "#a67f5b",
    "hair": "#1d2440", "hair-lit": "#46558a", "skin": "#e9b38d", "skin-dark": "#c98a69",
    "shirt": "#ffffff", "shirt-dark": "#b9cfe9", "pants": "#26365f", "pants-dark": "#182448",
    "bag": "#d8431f", "bag-dark": "#a52f15", "path": "#e2cf9c", "path-dark": "#c4aa72",
    "star": "0", "glow": "0", "sun": "1",
  },
  night: {
    "sky-0": "#0d1546", "sky-1": "#1f2b78", "sky-2": "#5a4f9f", "sky-3": "#c08bb0",
    "cloud-lit": "#8f96d6", "cloud-mid": "#5e66b0", "cloud-shade": "#3c4590",
    "hill-0": "#4a4a92", "hill-1": "#33397c", "hill-2": "#232c66",
    "field-0": "#1f4a63", "field-1": "#173a54", "field-2": "#102b45",
    "frond-lit": "#3b8078", "frond": "#1f5560", "frond-dark": "#113549", "rachis": "#5fa08c",
    "trunk": "#40395f", "trunk-dark": "#2a2749", "trunk-lit": "#6a5c84",
    "hair": "#10142f", "hair-lit": "#3a4380", "skin": "#a98196", "skin-dark": "#7f5f7f",
    "shirt": "#aab4e6", "shirt-dark": "#6d77b8", "pants": "#1a2350", "pants-dark": "#111838",
    "bag": "#c24a38", "bag-dark": "#83303a", "path": "#6a6794", "path-dark": "#4b4a7c",
    "star": "1", "glow": "1", "sun": "0",
  },
};

export function paletteCss(mode) {
  return Object.entries(palettes[mode]).map(([k, v]) => `--${k}:${v}`).join(";");
}

const c = (name) => `var(--${name})`;

function cloud(seed, cx, base, width, height, puffs) {
  const r = rng(seed);
  const items = [];
  for (let i = 0; i < puffs; i++) {
    const t = (i + 0.5) / puffs;
    const x = (t - 0.5) * width + (r() - 0.5) * width * 0.06;
    const dome = Math.pow(Math.sin(Math.PI * t), 0.8);
    const stack = 1 + Math.round(dome * 3.4);
    for (let k = 0; k < stack; k++) {
      const y = -(k / 3.6) * height * dome * (0.85 + r() * 0.3);
      const rad = (width / puffs) * (1.35 - k * 0.17) * (0.75 + r() * 0.55);
      items.push([cx + x + (r() - 0.5) * 34, base + y, rad]);
    }
  }
  const core = items.length;
  for (let i = 0; i < core; i++) {
    const [x, y, rad] = items[i];
    for (let q = 0; q < 2; q++) {
      const a = -Math.PI * (0.12 + 0.76 * r());
      items.push([x + Math.cos(a) * rad * 0.82, y + Math.sin(a) * rad * 0.82, rad * (0.26 + r() * 0.24)]);
    }
  }
  const ring = (dx, dy, k) => items.map(([x, y, rad]) => `<circle cx="${f(x + dx * rad)}" cy="${f(y + dy * rad)}" r="${f(rad * k)}"/>`).join("");
  return `<g fill="${c("cloud-shade")}">${ring(0, 0, 1)}</g><g fill="${c("cloud-mid")}">${ring(-0.12, -0.16, 0.86)}</g><g fill="${c("cloud-lit")}">${ring(-0.24, -0.3, 0.62)}</g>`;
}

function hill(seed, y, amp, step, color) {
  const r = rng(seed);
  let d = `M-60 ${H}L-60 ${f(y)}`;
  let px = -60, py = y;
  for (let x = -60 + step; x <= W + 60 + step; x += step) {
    const ny = y - amp * (0.15 + 0.85 * r()) * (0.6 + 0.4 * Math.sin(x / 260 + seed));
    d += `Q${f(px + step * 0.5)} ${f(Math.min(py, ny) - amp * 0.18)} ${f(x)} ${f(ny)}`;
    px = x; py = ny;
  }
  return `<path fill="${color}" d="${d}L${W + 60} ${H}Z"/>`;
}

// One frond, base at 0,0, growing along +x and drooping. Leaflets are single tapered strokes in one path.
function frond(seed, len, droop, leaf) {
  const r = rng(seed);
  const at = (t) => [len * t * (1 - 0.1 * t), -len * 0.2 * Math.sin(Math.PI * Math.min(1, t * 0.95)) + droop * t * t];
  let up = "", down = "";
  const n = 26;
  for (let i = 2; i <= n; i++) {
    const t = i / n;
    const [x, y] = at(t);
    const [x2, y2] = at(Math.min(1, t + 0.02));
    const a = Math.atan2(y2 - y, x2 - x) || 0.6;
    const l = leaf * Math.sin(Math.PI * (0.16 + 0.78 * t)) * (0.85 + r() * 0.3);
    const w = 3.4 - t * 1.4;
    for (const side of [-1, 1]) {
      const b = a + side * (0.95 - 0.35 * t) + (r() - 0.5) * 0.14;
      const tx = x + Math.cos(b) * l;
      const ty = y + Math.sin(b) * l + l * (side < 0 ? 0.2 : 0.3);
      const nx = Math.cos(a) * w, ny = Math.sin(a) * w;
      const p = `M${f(x - nx)} ${f(y - ny)}Q${f((x + tx) / 2 + nx)} ${f((y + ty) / 2 - l * 0.08)} ${f(tx)} ${f(ty)}Q${f((x + tx) / 2 + nx * 2)} ${f((y + ty) / 2 + ny)} ${f(x + nx)} ${f(y + ny)}Z`;
      if (side < 0) up += p; else down += p;
    }
  }
  const mid = at(0.5), end = at(1);
  return { up, down, spine: `M0 0Q${f(mid[0])} ${f(mid[1] * 2 - end[1] / 2)} ${f(end[0])} ${f(end[1])}` };
}

const FRONDS = [frond(3, 300, 120, 74), frond(8, 280, 190, 70), frond(14, 250, 60, 64)];

export function defs() {
  const syms = FRONDS.map((q, i) => `<g id="fr${i}"><path d="${q.down}" fill="var(--fd,${c("frond-dark")})"/><path d="${q.up}" fill="var(--fl,${c("frond")})"/><path d="${q.spine}" fill="none" stroke="${c("rachis")}" stroke-width="4" stroke-linecap="round"/></g>`).join("");
  const crown = [[-172, 1], [-150, 0], [-128, 2], [-104, 2], [-80, 2], [-56, 2], [-32, 0], [-10, 1], [12, 1], [168, 1]];
  const small = `<g id="palm"><path d="M-9 0L-6 190L6 190L9 0Z" fill="${c("trunk-dark")}"/>${crown.map(([a, i]) => `<use href="#fr${i}" transform="${place(a, 0.62)}"/>`).join("")}</g>`;
  return `<defs>
<linearGradient id="g-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c("sky-0")}"/><stop offset=".34" stop-color="${c("sky-1")}"/><stop offset=".66" stop-color="${c("sky-2")}"/><stop offset=".84" stop-color="${c("sky-3")}"/></linearGradient>
<linearGradient id="g-path" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c("path")}"/><stop offset="1" stop-color="${c("path-dark")}"/></linearGradient>
<radialGradient id="g-sun"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".12" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
${syms}${small}</defs>`;
}

// Fronds point left by mirroring, so gravity always pulls the tips down.
function place(angle, scale) {
  const left = Math.abs(angle) > 90;
  const rot = left ? (angle < 0 ? -180 - angle : 180 - angle) : angle;
  return `scale(${f(left ? -scale * 10 : scale * 10) / 10} ${f(scale * 10) / 10}) rotate(${f(rot)})`;
}

export function sky() {
  const r = rng(77);
  let stars = "";
  for (let i = 0; i < 150; i++) {
    const y = Math.pow(r(), 1.5) * 520;
    stars += `<circle cx="${f(r() * W)}" cy="${f(y)}" r="${f(0.7 + r() * 1.7)}" opacity="${f(0.35 + r() * 0.65)}"/>`;
  }
  return `<rect width="${W}" height="${H}" fill="url(#g-sky)"/>
<g fill="#fff" style="opacity:${c("star")}">${stars}<path d="M812 118A44 44 0 1 0 850 184A36 36 0 1 1 812 118Z" fill="#fdf3d8"/></g>
<circle cx="1130" cy="110" r="300" fill="url(#g-sun)" style="opacity:${c("sun")}"/>`;
}

export function cloudsFar() {
  return cloud(21, 520, 640, 760, 120, 13) + cloud(34, 1500, 620, 620, 170, 10) + cloud(5, -40, 630, 420, 90, 8);
}

export function cloudsNear() {
  return cloud(11, 1010, 640, 640, 420, 11) + cloud(46, 1420, 660, 420, 210, 8) + cloud(52, 330, 668, 420, 90, 9);
}

export function land() {
  const r = rng(9);
  let rows = "";
  const row = (y, scale, gap, shade) => {
    let s = "";
    for (let x = -40 + r() * gap; x < W + 60; x += gap * (0.8 + r() * 0.4)) {
      s += `<use href="#palm" transform="translate(${f(x)} ${f(y - 190 * scale + r() * 6)}) scale(${Math.round(scale * 1000) / 1000})"/>`;
    }
    rows += `<g style="${shade}">${s}</g>`;
  };
  row(672, 0.2, 40, `--fl:${c("hill-2")};--fd:${c("hill-2")};--rachis:${c("hill-2")};--trunk-dark:${c("hill-2")}`);
  const near = [];
  rows += `<path fill="${c("field-0")}" d="M-20 668Q400 646 800 664T1620 656V900H-20Z"/>`;
  row(708, 0.34, 92, `--fl:${c("field-1")};--fd:${c("field-2")};--rachis:${c("field-0")}`);
  rows += `<path fill="${c("field-1")}" d="M-20 712Q420 688 860 708T1620 696V900H-20Z"/>`;
  for (const [x, y, s] of [[70, 790, 0.72], [300, 762, 0.56], [500, 750, 0.48], [1540, 772, 0.62]]) {
    near.push(`<use href="#palm" transform="translate(${x} ${f(y - 190 * s)}) scale(${s})"/>`);
  }
  return `${hill(4, 640, 96, 130, c("hill-0"))}${hill(12, 658, 66, 100, c("hill-1"))}${rows}
<g>${near.join("")}</g>
<path fill="url(#g-path)" d="M690 900C760 820 838 770 872 716L892 716C900 776 960 830 1090 900Z"/>
<path fill="${c("field-2")}" d="M-20 806Q300 770 640 832Q700 846 700 900H-20Z"/>
<path fill="${c("field-2")}" d="M1060 900Q1080 838 1240 812T1620 790V900Z"/>`;
}

const BUNCHES = [
  { x: -78, y: 30, s: 1.05, k: "B1", fill: "#e8502b", dark: "#9c2c1b" },
  { x: 70, y: 38, s: 1, k: "B2", fill: "#e07a2c", dark: "#8f3f1f" },
  { x: -4, y: 74, s: 0.94, k: "B3", fill: "#8b5a45", dark: "#4a2c33" },
  { x: 4, y: -6, s: 0.68, k: "B4", fill: "#6d5168", dark: "#33263a" },
];
const GRADE = { B1: "#e8502b", B2: "#f0a63a", B3: "#a9bf3f", B4: "#3f9a63" };

function bunch({ x, y, s, fill, dark }, seed) {
  const r = rng(seed);
  let dots = "", lit = "";
  for (let i = 0; i < 46; i++) {
    const a = r() * Math.PI * 2, q = Math.sqrt(r());
    const dx = Math.cos(a) * q * 27, dy = Math.sin(a) * q * 33;
    dots += `<circle cx="${f(dx)}" cy="${f(dy)}" r="${f(5 + r() * 2)}"/>`;
    if (dx < 6 && dy < 8) lit += `<circle cx="${f(dx - 1.5)}" cy="${f(dy - 2)}" r="2.4"/>`;
  }
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="31" ry="37" fill="${dark}"/><g fill="${fill}">${dots}</g><g fill="#fff" opacity=".28">${lit}</g></g>`;
}

export const TREE = { x: 1270, y: 420 };

export function tree() {
  const r = rng(31);
  const back = [[-168, 1], [-140, 0], [-112, 2], [-88, 2], [-62, 2], [-38, 0], [-12, 1], [176, 1], [4, 1]];
  const front = [[-158, 0], [-126, 2], [-98, 2], [-74, 2], [-48, 2], [-24, 0], [168, 1], [12, 1]];
  const set = (list, scale, style, off) => list.map(([a, i], n) =>
    `<g transform="${place(a, scale * (0.92 + r() * 0.16))}"><g class="sway" style="--d:${f(-((n + off) * 0.83) % 7)}s"><use href="#fr${i}"/></g></g>`).join("").replace(/^/, `<g style="${style}">`) + "</g>";
  let scars = "";
  for (let i = 0; i < 17; i++) {
    const y = 78 + i * 24, w = 34 + i * 1.4;
    scars += `<path d="M${f(-w)} ${y}l${f(w * 0.66)} 16l${f(w * 0.66)} -16l${f(w * 0.66)} 16l0 12l${f(-w * 0.66)} -14l${f(-w * 0.66)} 14l${f(-w * 0.66)} -14Z" fill="${c(i % 2 ? "trunk" : "trunk-dark")}"/>`;
  }
  return `<g transform="translate(${TREE.x} ${TREE.y})">
${set(back, 1.42, `--fl:${c("frond-dark")};--fd:${c("frond-dark")}`, 0)}
<path d="M-36 40Q-44 260 -66 480L70 480Q46 260 38 40Z" fill="${c("trunk")}"/>${scars}
<path d="M-34 60Q-42 260 -62 480L-40 480Q-24 260 -20 60Z" fill="${c("trunk-lit")}" opacity=".5"/>
<ellipse cx="0" cy="26" rx="92" ry="52" fill="${c("frond-dark")}"/>
${set(front, 1.3, `--fl:${c("frond-lit")};--fd:${c("frond")}`, 4)}
${[3, 0, 1, 2].map((i) => bunch(BUNCHES[i], 60 + i)).join("")}
</g>`;
}

export function boxes() {
  return `<g transform="translate(${TREE.x} ${TREE.y})">${BUNCHES.map((b, i) => {
    const w = 78 * b.s, h = 90 * b.s, x = b.x - w / 2, y = b.y - h / 2, q = 15;
    const corner = `M${f(x)} ${f(y + q)}V${f(y)}H${f(x + q)}M${f(x + w - q)} ${f(y)}H${f(x + w)}V${f(y + q)}M${f(x + w)} ${f(y + h - q)}V${f(y + h)}H${f(x + w - q)}M${f(x + q)} ${f(y + h)}H${f(x)}V${f(y + h - q)}`;
    const lx = b.k === "B1" ? x - 42 : b.k === "B2" ? x + w + 6 : b.x - 18;
    const ly = b.k === "B3" ? y + h + 6 : b.k === "B4" ? y - 30 : y;
    return `<g class="lock" style="--i:${i}"><path d="${corner}" fill="none" stroke="#0b1430" stroke-opacity=".5" stroke-width="9"/><path d="${corner}" fill="none" stroke="${GRADE[b.k]}" stroke-width="5"/><rect x="${f(lx)}" y="${f(ly)}" width="36" height="24" fill="${GRADE[b.k]}"/><text x="${f(lx + 18)}" y="${f(ly + 17.5)}" text-anchor="middle" font-family="'Zen Kaku Gothic New',Verdana,sans-serif" font-weight="700" font-size="17" fill="#0b1430">${b.k}</text></g>`;
  }).join("")}</g>`;
}

export function person() {
  return `<g transform="translate(948 602)">
<ellipse cx="6" cy="216" rx="62" ry="9" fill="${c("path-dark")}"/>
<path d="M-22 112L-26 208H-4L2 128L10 208H33L28 112Z" fill="${c("pants")}"/><path d="M6 118L12 208H33L28 112Z" fill="${c("pants-dark")}"/>
<path d="M-30 206h27v9h-32q-2-6 5-9ZM10 206h24q8 3 6 9h-30Z" fill="#f4f7ff"/>
<path d="M-30 40Q-34 78 -28 120Q2 130 32 120Q36 78 30 38Q0 24 -30 40Z" fill="${c("shirt")}"/><path d="M14 30Q24 80 14 125L32 120Q36 78 30 38Z" fill="${c("shirt-dark")}"/>
<path class="hem" d="M-28 112Q-44 118 -50 130Q-34 128 -24 121Z" fill="${c("shirt-dark")}"/>
<path d="M-20 44Q-26 78 -20 104Q0 110 18 104Q24 78 18 44Q0 36 -20 44Z" fill="${c("bag")}"/><path d="M6 40Q14 76 8 107L18 104Q24 78 18 44Z" fill="${c("bag-dark")}"/><path d="M-13 72H10V94H-13Z" fill="${c("bag-dark")}"/>
<path d="M22 44Q44 38 58 8L48 0Q36 20 18 30Z" fill="${c("shirt")}"/><path d="M58 8L70 -20L60 -25L48 0Z" fill="${c("skin")}"/><path d="M64 -12L70 -20L60 -25L56 -16Z" fill="${c("skin-dark")}"/>
<path d="M28 58Q50 50 66 14L58 6Q42 30 24 40Z" fill="${c("shirt-dark")}"/>
<rect x="56" y="-52" width="22" height="36" rx="3" transform="rotate(14 67 -34)" fill="#0f1836"/><circle cx="66" cy="-45" r="3" fill="#8fd0ff"/>
<path d="M-8 18H10V38Q0 44 -8 38Z" fill="${c("skin-dark")}"/>
<ellipse cx="2" cy="-2" rx="25" ry="27" fill="${c("skin")}"/>
<path class="hair" d="M-28 6Q-34 -34 2 -36Q36 -34 30 2L26 18L20 8L16 24L8 12L0 27L-8 13L-16 24L-20 10L-27 18Z" fill="${c("hair")}"/>
<path d="M-20 -14Q-10 -30 8 -28Q-6 -22 -12 -8Z" fill="${c("hair-lit")}"/>
</g>`;
}

export function grass() {
  const r = rng(64);
  const tuft = (x0, x1, y, n, tall, color, cls) => {
    let d = "";
    for (let i = 0; i < n; i++) {
      const x = x0 + (x1 - x0) * r(), h = tall * (0.5 + r() * 0.6), lean = (r() - 0.3) * h * 0.55;
      d += `M${f(x - 4)} ${y}Q${f(x)} ${f(y - h * 0.6)} ${f(x + lean)} ${f(y - h)}Q${f(x + 6)} ${f(y - h * 0.5)} ${f(x + 5)} ${y}Z`;
    }
    return `<path class="${cls}" d="${d}" fill="${color}"/>`;
  };
  let flies = "";
  for (let i = 0; i < 22; i++) flies += `<circle class="fly" style="--d:${f(-r() * 6)}s" cx="${f(r() * W)}" cy="${f(600 + r() * 250)}" r="${f(2 + r() * 2)}"/>`;
  return `${tuft(-10, 700, 905, 150, 74, c("field-2"), "blade")}${tuft(1060, 1610, 905, 130, 86, c("field-2"), "blade")}${tuft(-10, 560, 908, 90, 54, c("frond-dark"), "blade late")}${tuft(1180, 1610, 908, 80, 58, c("frond-dark"), "blade late")}
<g fill="#fff3a8" style="opacity:${c("glow")}">${flies}</g>`;
}

export const motionCss = `
.sway{transform-box:view-box;transform-origin:0 0;animation:sway 7s ease-in-out infinite alternate;animation-delay:var(--d)}
.blade{transform-box:fill-box;transform-origin:50% 100%;animation:blade 5s ease-in-out infinite alternate}
.blade.late{animation-delay:-2.4s}
.lock{transform-box:fill-box;transform-origin:center;animation:lock .5s cubic-bezier(.2,1.3,.4,1) both;animation-delay:calc(1s + var(--i)*.45s)}
.fly{animation:fly 3.4s ease-in-out infinite alternate;animation-delay:var(--d)}
@keyframes sway{from{transform:rotate(-1.6deg)}to{transform:rotate(2.2deg)}}
@keyframes blade{from{transform:skewX(-3deg)}to{transform:skewX(5deg)}}
@keyframes lock{from{opacity:0;transform:scale(1.7)}to{opacity:1;transform:none}}
@keyframes fly{from{opacity:.05;transform:translate(0,0)}to{opacity:1;transform:translate(14px,-18px)}}
@media (prefers-reduced-motion:reduce){.sway,.blade,.lock,.fly,.drift{animation:none!important}}`;
