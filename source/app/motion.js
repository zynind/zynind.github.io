"use client";
import { useEffect } from "react";
import { animate } from "animejs/animation";
import { createTimeline } from "animejs/timeline";
import { onScroll } from "animejs/events";
import { splitText } from "animejs/text";
import { stagger } from "animejs/utils";

// Every scene starts from the finished page and is undone by revert(), so without JavaScript
// or with reduced motion the page is simply complete.

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const scrub = (target, enter, leave, sync = 0.92) => onScroll({ target, enter, leave, sync });

// The day: sky colour and sun follow the sections. Timeline time equals scroll position in pixels.
const SUN = [[80, 24], [90, 62], [12, 40], [70, 74], [24, 92]]; // centre of the disc, vw and vh
function day() {
  const css = getComputedStyle(document.documentElement);
  const token = (name, i) => css.getPropertyValue(`--${name}-${i + 1}`).trim();
  const vh = innerHeight, vw = innerWidth, end = Math.max(1, document.documentElement.scrollHeight - vh);
  const at = ([x, y]) => ({ x: (x / 100) * vw, y: (y / 100) * vh });
  const tl = createTimeline({ defaults: { ease: "linear" }, autoplay: onScroll({ target: document.body, enter: "top top", leave: "bottom bottom", sync: 0.96 }) });
  const stops = $$("[data-sky]").map((el) => [Number(el.dataset.sky), el.getBoundingClientRect().top + scrollY]);
  const first = at(SUN[0]);
  let from = { sky: token("sky", 0), sun: token("sun", 0), ...first }, last = 0;
  stops.forEach(([i, top], k) => {
    const start = Math.max(last, Math.min(end - 2, top - vh * 0.85)), length = Math.max(1, Math.min(vh * 0.7, end - start - 1));
    const to = { sky: token("sky", i), sun: token("sun", i), ...at(SUN[i]) };
    // The sky changes around each heading; the sun keeps moving the whole way there.
    tl.add("#sky", { backgroundColor: { from: from.sky, to: to.sky }, duration: length }, start);
    tl.add("#sun", { x: { from: from.x, to: to.x }, y: { from: from.y, to: to.y }, backgroundColor: { from: from.sun, to: to.sun }, duration: start + length - last }, last);
    from = to; last = start + length;
    if (k === stops.length - 1 && last < end) tl.add({ duration: end - last }, last);
  });
  return () => tl.revert();
}

// 16 boxes gather into 7 bunches. Pinned on wide screens only.
function harvest(wide) {
  const root = $(".harvest"), wall = $(".wall", root), photos = $$(".photo", root), count = $("[data-count]", root), unit = $("[data-unit]", root);
  const done = [count.textContent, unit.textContent], total = $$(".cut", root).length;
  const LIFT = 160, TRAVEL = 620, arrivals = [];
  const tl = createTimeline({
    defaults: { ease: "inOutSine" },
    autoplay: wide ? scrub(root, "top top", "bottom bottom") : scrub(wall, "bottom-=12% center", "top+=8% center"),
    onUpdate: (self) => {
      const n = total - arrivals.filter((t) => self.currentTime >= t).length, over = n === total - arrivals.length;
      if (count.textContent !== String(n)) count.textContent = n;
      const words = over ? done[1] : "boxes on four photos";
      if (unit.textContent !== words) unit.textContent = words;
    },
  });
  count.textContent = total; unit.textContent = "boxes on four photos";
  tl.add($$(".shade", root), { opacity: { from: 0, to: 0.62 }, duration: 900 }, 100);
  $$(".pile", root).forEach((pile, b) => {
    const tray = $(".tray", pile), box = tray.getBoundingClientRect();
    tl.add($(".grade", pile), { opacity: { from: 0, to: 1 }, duration: 200 }, 150 + b * 190 + LIFT + TRAVEL);
    $$(".cut", pile).forEach((cut, i) => {
      const [p, x1, y1, w] = cut.dataset.box.split(",").map(Number), frame = photos[p].getBoundingClientRect(), k = frame.width / 960;
      const cw = cut.offsetWidth, ch = cut.offsetHeight, scale = (w * k) / cw;
      const x = frame.left + x1 * k + (w * k) / 2 - (box.left + cut.offsetLeft + cw / 2);
      const y = frame.top + y1 * k + (ch * scale) / 2 - (box.top + cut.offsetTop + ch / 2);
      const start = 150 + b * 190 + i * 70, end = Number(cut.dataset.shift);
      tl.add(cut, {
        x: [{ from: x, to: x, duration: LIFT }, { to: end, duration: TRAVEL }],
        y: [{ from: y, to: y - 14, duration: LIFT }, { to: end * -5 / 7, duration: TRAVEL, ease: "inOutQuad" }],
        scale: [{ from: scale, to: scale * 1.25, duration: LIFT }, { to: 1, duration: TRAVEL }],
        rotate: [{ from: 0, to: 0, duration: LIFT }, { to: Number(cut.dataset.tilt), duration: TRAVEL }],
      }, start);
      if (i) arrivals.push(start + LIFT + TRAVEL - 60);
    });
  });
  tl.add({ duration: 260 }); // a short rest on the finished piles
  return () => { tl.revert(); [count.textContent, unit.textContent] = done; };
}

// The detector opens like a detection box being drawn.
function openRoom() {
  const a = animate("#demo", {
    clipPath: { from: "inset(9% 16% 9% 16%)", to: "inset(0% 0% 0% 0%)" }, ease: "linear",
    autoplay: scrub("#demo", "bottom top", "top+=62% top"),
  });
  return () => a.revert();
}

function cases() {
  const undo = [];
  const keep = (a) => { undo.push(() => a.revert()); return a; };

  $$(".case figure > img, .congcard > img").forEach((img) => keep(animate(img, {
    clipPath: { from: "inset(16% 20% 16% 20%)", to: "inset(0% 0% 0% 0%)" }, scale: { from: 1.08, to: 1 }, ease: "linear",
    autoplay: scrub(img, "bottom top", "center center"),
  })));

  // Boxes are drawn in the order the detector is sure of them.
  $$(".detected").forEach((el) => {
    const tl = keep(createTimeline({ defaults: { ease: "linear" }, autoplay: scrub(el, "bottom-=15% top", "center center") }));
    tl.add($("img", el), { scale: { from: 1.14, to: 1 }, duration: 1000 }, 0);
    $$("g", el).forEach((g, i) => {
      tl.add($("rect", g), { strokeDashoffset: { from: 1, to: 0 }, duration: 420 }, 120 + i * 150);
      tl.add($("text", g), { opacity: { from: 0, to: 1 }, duration: 120 }, 480 + i * 150);
    });
  });

  $$(".chart li").forEach((li, i) => {
    const b = $("b", li), text = b.textContent, value = parseFloat(text), n = { v: 0 };
    b.textContent = "0.0%";
    keep(animate($("i i", li), { scaleX: { from: 0, to: 1 }, duration: 1300, delay: i * 140, ease: "out(4)", autoplay: onScroll({ target: li, enter: "bottom-=12% top", repeat: false }) }));
    keep(animate(n, {
      v: value, duration: 1300, delay: i * 140, ease: "out(4)", onUpdate: () => { b.textContent = `${n.v.toFixed(1)}%`; },
      autoplay: onScroll({ target: li, enter: "bottom-=12% top", repeat: false }),
    }));
    undo.push(() => { b.textContent = text; });
  });
  return () => undo.reverse().forEach((f) => f());
}

// Three projects are dealt from one stack, like the card game above them.
function deal(wide) {
  const list = $(".featured"), items = $$("li", list), box = list.getBoundingClientRect();
  if (!wide) return () => {};
  const tl = createTimeline({ defaults: { ease: "out(3)" }, autoplay: scrub(list, "bottom top", "center+=8% center") });
  items.forEach((li, i) => {
    const img = $("img", li), r = img.getBoundingClientRect();
    tl.add(img, {
      x: { from: box.left + box.width / 2 - (r.left + r.width / 2), to: 0 }, y: { from: -70 + i * 10, to: 0 }, rotate: { from: [-9, 2, 10][i], to: 0 }, scale: { from: 0.82, to: 1 }, duration: 800,
    }, i * 90);
    tl.add($$("h3, p, a", li), { opacity: { from: 0, to: 1 }, duration: 260, ease: "linear" }, 600 + i * 90);
  });
  return () => tl.revert();
}

function readAlong() {
  const p = $(".about > .lead"), split = splitText(p, { words: true });
  const a = animate(split.words, { opacity: { from: 0.22, to: 1 }, delay: stagger(60), duration: 160, ease: "linear", autoplay: scrub(p, "bottom-=12% top", "center bottom") });
  return () => { a.revert(); split.revert(); };
}

function nightfall() {
  const tl = createTimeline({ defaults: { ease: "linear" }, autoplay: scrub("footer", "bottom top", "bottom bottom") });
  tl.add("#moon", { y: { from: "70%", to: "0%" }, duration: 1000 }, 0);
  tl.add(".moon i", { opacity: { from: 0, to: 1 }, delay: stagger(40), duration: 200 }, 300);
  return () => tl.revert();
}

export default function Motion() {
  useEffect(() => {
    const root = document.documentElement, calm = matchMedia("(prefers-reduced-motion: reduce)"), dark = matchMedia("(prefers-color-scheme: dark)");
    let undo = [], undoDay = null, width = 0, height = 0, timer;

    const clear = () => { undoDay?.(); undoDay = null; undo.reverse().forEach((f) => f()); undo = []; root.classList.remove("moving"); };
    const build = () => {
      clear();
      width = innerWidth; height = root.scrollHeight;
      if (calm.matches) return;
      root.classList.add("moving");
      const wide = width > 900;
      undo = [harvest(wide), openRoom(), cases(), deal(wide), readAlong(), nightfall()];
      height = root.scrollHeight;
      undoDay = day();
    };
    const redoDay = () => { if (calm.matches) return; undoDay?.(); undoDay = day(); };

    // A new width moves everything; a new height (an opened detail) only moves the day.
    const watch = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (innerWidth !== width) build();
        else if (root.scrollHeight !== height) { height = root.scrollHeight; redoDay(); }
      }, 180);
    });
    const theme = new MutationObserver(redoDay);

    // The header leaves while reading and returns on the way up.
    const bar = document.querySelector(".top");
    bar.classList.add("live");
    let y = scrollY;
    const onMove = () => {
      if (Math.abs(scrollY - y) < 6) return;
      bar.classList.toggle("away", scrollY > y && scrollY > 120);
      bar.classList.toggle("over", scrollY > 24);
      y = scrollY;
    };

    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive) return;
      build();
      watch.observe(document.body);
      theme.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    });
    calm.addEventListener("change", build);
    dark.addEventListener("change", redoDay);
    addEventListener("scroll", onMove, { passive: true });
    return () => {
      alive = false; clearTimeout(timer); clear(); watch.disconnect(); theme.disconnect();
      calm.removeEventListener("change", build); dark.removeEventListener("change", redoDay); removeEventListener("scroll", onMove);
    };
  }, []);
  return null;
}
