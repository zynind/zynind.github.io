"use client";
import { useState } from "react";

export default function SceneControls() {
  const [paused, setPaused] = useState(false);
  const toggle = () => {
    document.getElementById("scene").classList.toggle("paused", !paused);
    setPaused(!paused);
  };
  return (
    <button type="button" className="scene-pause" onClick={toggle}>
      {paused ? "Play scene" : "Pause scene"}
    </button>
  );
}
