"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 480);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <button
      type="button"
      className="fixed right-4 bottom-4 z-40 flex size-12 items-center justify-center rounded-full bg-ocean text-paper shadow-lg shadow-ocean/25 motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 sm:right-6 sm:bottom-6"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}
