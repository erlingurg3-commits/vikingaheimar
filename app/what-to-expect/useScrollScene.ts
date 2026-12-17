"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useScrollScene — one rAF loop that turns scroll position into CSS custom
 * properties. Nothing on this page runs on a timer; every value below answers
 * the scroll and is smoothed by a lerp so the motion has weight.
 *
 * Written on the scene element:
 *   --p    scroll progress through the scene. 0 at the top of the page, 1 when
 *          the last row's top reaches the viewport centre. Clamped 0–1.
 *   --v    smoothed scroll velocity in px/frame, clamped to ±40.
 *   --dir  sign of the velocity (-1, 0, 1).
 *   --i    intro progress, see INTRO below.
 *
 * Written on each registered row element:
 *   --draw 0 when the row's top is at the viewport bottom, 1 once it reaches
 *          60% of viewport height. Scrolling back up un-draws it.
 *
 * INTRO — the one exception to "everything answers the scroll". At the top of
 * the page --p is 0, so a visitor who never scrolls would be looking at a blank
 * frame. So --i ramps 0→1 over INTRO_MS on mount and the stylesheet takes
 * max(--p-derived, --i-derived) per group: the ship draws itself on in the same
 * staggered order, then holds.
 *
 * Handing control to the scroll is a decay, not a switch. The moment the
 * visitor scrolls, --i lerps down to 0 (slowly — LERP_I) while --p climbs, so
 * max() crossfades between the two. Swapping a class instead would snap the
 * fully-drawn ship back to blank at p=0, which is the opposite of what the
 * intro is for.
 */

const LERP = 0.08; // progress + velocity smoothing
const LERP_I = 0.025; // intro decay — slow, so --p has time to take over
const V_CLAMP = 40; // px/frame
const INTRO_MS = 2600;
const DRAW_START = 1.0; // row top at viewport bottom
const DRAW_END = 0.6; // row top at 60% viewport height
const REST = 0.0005; // below this, everything has settled — park the loop

const clamp = (n: number, lo: number, hi: number) => (n < lo ? lo : n > hi ? hi : n);

export function useScrollScene() {
  const [scene, setScene] = useState<HTMLElement | null>(null);
  const rows = useRef(new Map<number, HTMLElement>());
  const rowRefs = useRef(new Map<number, (el: HTMLElement | null) => void>());
  const remeasure = useRef<() => void>(() => {});

  const sceneRef = useCallback((el: HTMLElement | null) => setScene(el), []);

  /** Stable callback ref per row index, so rows can mount in any order. */
  const registerRow = useCallback((index: number) => {
    let cb = rowRefs.current.get(index);
    if (!cb) {
      cb = (el: HTMLElement | null) => {
        if (el) rows.current.set(index, el);
        else rows.current.delete(index);
        remeasure.current();
      };
      rowRefs.current.set(index, cb);
    }
    return cb;
  }, []);

  useEffect(() => {
    if (!scene) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // Draw everything, hold the ship still. No loop, no listeners.
      scene.style.setProperty("--p", "1");
      scene.style.setProperty("--v", "0");
      scene.style.setProperty("--dir", "0");
      scene.style.setProperty("--i", "1");
      rows.current.forEach((el) => el.style.setProperty("--draw", "1"));
      scene.classList.add("ready");
      return;
    }

    // Document-absolute tops, cached here and re-read only on resize/reflow —
    // getBoundingClientRect is viewport-relative, so per-frame we just subtract
    // scrollY rather than touching layout again.
    let geom: { el: HTMLElement; top: number }[] = [];
    let end = 1;

    const measure = () => {
      const y = window.scrollY;
      geom = [...rows.current.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([, el]) => ({ el, top: el.getBoundingClientRect().top + y }));
      const last = geom[geom.length - 1];
      end = Math.max(1, (last ? last.top : window.innerHeight) - window.innerHeight / 2);
      wake();
    };
    remeasure.current = measure;

    let raf = 0;
    let running = false;
    let lastY = window.scrollY;
    let scrolled = false;
    const born = performance.now();

    let p = 0,
      v = 0,
      i = 0;

    const frame = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const dy = y - lastY;
      lastY = y;

      if (dy !== 0) scrolled = true;

      const pT = clamp(y / end, 0, 1);
      const vT = clamp(dy, -V_CLAMP, V_CLAMP);
      // Ramp exactly while untouched; decay gently once the scroll takes over.
      const iT = scrolled ? 0 : clamp((performance.now() - born) / INTRO_MS, 0, 1);

      p += (pT - p) * LERP;
      v += (vT - v) * LERP;
      i = scrolled ? i + (iT - i) * LERP_I : iT;

      scene.style.setProperty("--p", p.toFixed(4));
      scene.style.setProperty("--v", v.toFixed(3));
      scene.style.setProperty("--dir", v > 0.2 ? "1" : v < -0.2 ? "-1" : "0");
      scene.style.setProperty("--i", i.toFixed(4));

      const span = vh * (DRAW_START - DRAW_END);
      for (const row of geom) {
        const top = row.top - y;
        row.el.style.setProperty("--draw", clamp((vh - top) / span, 0, 1).toFixed(4));
      }

      if (!scrolled || performance.now() - born > INTRO_MS) scene.classList.add("ready");

      // Park the loop once nothing is moving; any scroll or resize wakes it.
      const settled =
        Math.abs(pT - p) < REST &&
        Math.abs(vT - v) < REST &&
        Math.abs(iT - i) < REST &&
        dy === 0 &&
        (scrolled || iT === 1);
      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const wake = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };

    measure();

    const onResize = () => measure();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Fonts and late-mounting art change row positions after first paint.
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(scene);

    return () => {
      cancelAnimationFrame(raf);
      running = false;
      remeasure.current = () => {};
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, [scene]);

  return { sceneRef, registerRow };
}
