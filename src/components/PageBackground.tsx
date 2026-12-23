"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

/**
 * Full-viewport particle backdrop used on Work / About / Contact.
 * The inverted particle study is fixed behind the paper content and zoomed in
 * (see .page-bg img). Its slow scroll drift is a CSS scroll-driven animation
 * (`animation-timeline: scroll(root block)`) so it runs on the compositor and
 * stays smooth on phones.
 *
 * Browsers without scroll-driven animations fall back to writing --bg-shift
 * from a rAF-throttled scroll listener — and on touch devices, where a JS
 * scroll listener judders against momentum scrolling, the fallback leaves the
 * zoomed field still instead.
 */
export default function PageBackground({
  name,
}: {
  name: "work" | "about" | "contact";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("animation-timeline", "scroll(root block)");
    if (supportsScrollTimeline) return;

    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let raf = 0;
    let listening = false;

    const wantsDrift = () => !reduced.matches && finePointer.matches;

    const update = () => {
      raf = 0;
      if (!wantsDrift()) {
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
      const wanted = wantsDrift();
      if (wanted && !listening) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        listening = true;
      } else if (!wanted && listening) {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        listening = false;
      }
      update();
    };

    sync();
    reduced.addEventListener("change", sync);
    finePointer.addEventListener("change", sync);

    return () => {
      reduced.removeEventListener("change", sync);
      finePointer.removeEventListener("change", sync);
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
