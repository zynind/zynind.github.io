"use client";

export default function ThemeToggle() {
  // The new theme opens as a circle from the button.
  const toggle = (e) => {
    const root = document.documentElement;
    const cur = root.getAttribute("data-theme");
    const dark = cur === "dark" || (!cur && matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    const apply = () => {
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch {}
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const b = e.currentTarget.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.4, 0, 0.1, 1)", pseudoElement: "::view-transition-new(root)" },
    )).catch(() => {});
  };

  // Both words are rendered; CSS shows the theme the button switches to, so the server markup never mismatches.
  return (
    <button className="theme" type="button" onClick={toggle}>
      <span className="to-dark">Dark</span>
      <span className="to-light">Light</span>
    </button>
  );
}
