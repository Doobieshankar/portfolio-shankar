"use client";

import { useEffect } from "react";

// One listener feeds the cursor position to every .spot card for its glow.
const Spotlight = () => {
  useEffect(() => {
    const move = (e) => {
      for (const el of document.querySelectorAll(".spot")) {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - r.left}px`);
        el.style.setProperty("--y", `${e.clientY - r.top}px`);
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
};

export default Spotlight;
