"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * Full-viewport particle backdrop used on Work / About / Contact.
 * The inverted particle study is fixed behind the paper content and zoomed in
 * (see .page-bg img); as the page scrolls it drifts slowly in the same
 * direction — a fraction of scroll speed, never 1:1 — via --bg-shift (-1…1).
 */
export default function PageBackground({
  name,
}: {
  name: "work" | "about" | "contact";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let listening = false;

    const update = () => {
      raf = 0;
      if (reduced.matches) {
        el.style.setProperty("--bg-shift", "0");
        return;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0.5;
      // +1 at the top, -1 at the bottom: the field travels in the same
      // direction as the page, just slower.
      el.style.setProperty("--bg-shift", String(1 - progress * 2));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const sync = () => {
      // Only listen for scroll when motion is allowed.
      if (reduced.matches && listening) {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        listening = false;
      } else if (!reduced.matches && !listening) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        listening = true;
      }
      update();
    };

    sync();
    reduced.addEventListener("change", sync);

    return () => {
      reduced.removeEventListener("change", sync);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="page-bg" ref={ref} aria-hidden="true">
      <img
        src={asset(`/media/backgrounds/${name}.jpg`)}
        alt=""
        width={1080}
        height={1350}
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}
