"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const cur = root.getAttribute("data-theme");
    const dark = cur === "dark" || (!cur && matchMedia("(prefers-color-scheme: dark)").matches);
    const next = dark ? "light" : "dark";
    const apply = () => {
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch {}
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) apply();
    else document.startViewTransition(apply);
  };

  // Both words are rendered; CSS shows the theme the button switches to, so the server markup never mismatches.
  return (
    <button className="theme" type="button" onClick={toggle}>
      <span className="to-dark">Dark</span>
      <span className="to-light">Light</span>
    </button>
  );
}
