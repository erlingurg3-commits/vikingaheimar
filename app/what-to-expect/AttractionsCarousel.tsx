"use client";

/**
 * AttractionsCarousel — phone-first, one portrait card at a time.
 *
 * Replaces the landscape rows in Experiences.tsx as the lead section of
 * /what-to-expect. The photobooth reel is cut into three consecutive "step"
 * slides so the visitor reads it as a sequence: choose → gear up → pose.
 *
 * Everything editable lives in SLIDES below.
 *
 * Media kinds:
 *   video       → active slide only: autoplay muted + loop + playsInline
 *   image       → <img loading="lazy">
 *   placeholder → soft dark panel showing the title (never a broken image)
 * A file that fails to load falls back to the placeholder panel.
 *
 * Accessibility: the region carries aria-roledescription="carousel", each slide
 * is a labelled group with aria-hidden on the inactive ones, Left/Right arrows
 * move between slides, and a polite live region announces the position.
 *
 * Reduced motion: no autoplay and no slide transition — the poster image is
 * shown and navigation still works.
 */

import React, { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

/* ------------------------------------------------------------------ *
 * CONTENT — edit here
 * ------------------------------------------------------------------ */

const GOLD = "#d4a843";

type Media =
  | { type: "video"; src: string; poster: string }
  | { type: "image"; src: string }
  | { type: "placeholder" };

type Slide = {
  /** Stable key + the label announced to screen readers. */
  id: string;
  kicker: string;
  title: string;
  /** Optional step sub-label — used by the three photobooth slides. */
  step?: string;
  body: string;
  /** Describes the media for assistive tech. */
  alt: string;
  media: Media;
};

const SLIDES: Slide[] = [
  {
    id: "photobooth-1",
    kicker: "Say cheese, warrior",
    title: "The Photobooth",
    step: "Step 1 · Choose your look",
    body: "Cloaks, tunics, helmets and shields on the rack — pick the Viking you want to be.",
    alt: "A visitor choosing a costume from the rack",
    media: { type: "video", src: "/experiences/photobooth-1.mp4", poster: "/experiences/photobooth-1.jpg" },
  },
  {
    id: "photobooth-2",
    kicker: "Say cheese, warrior",
    title: "The Photobooth",
    step: "Step 2 · Helmet & cloak",
    body: "Helmet on, cloak over the shoulder. The transformation takes about a minute.",
    alt: "A visitor wearing a Viking helmet and cloak",
    media: { type: "video", src: "/experiences/photobooth-2.mp4", poster: "/experiences/photobooth-2.jpg" },
  },
  {
    id: "photobooth-3",
    kicker: "Say cheese, warrior",
    title: "The Photobooth",
    step: "Step 3 · Strike a pose",
    body: "Shield up, chin out. Take the saga home with you.",
    alt: "A visitor posing with a Viking shield and sword",
    media: { type: "video", src: "/experiences/photobooth-3.mp4", poster: "/experiences/photobooth-3.jpg" },
  },
  {
    id: "ship",
    kicker: "Step aboard",
    title: "Step On Board the Ship",
    body: "Stand on the deck of the Íslendingur — the Viking ship that truly crossed the Atlantic.",
    alt: "The Íslendingur Viking ship",
    media: { type: "image", src: "/experiences/ship.jpg" },
  },
  {
    id: "cafe",
    kicker: "Rest and refuel",
    title: "The Café",
    body: "Coffee, hot chocolate and fresh pastries — a warm place to rest your legs after the voyage.",
    alt: "The Víkingaheimar café",
    media: { type: "image", src: "/experiences/cafe.jpg" },
  },
  {
    id: "games",
    kicker: "Pull up a bench",
    title: "Games in the Great Hall",
    body: "The main hall is stocked with board games. Roll the dice over a coffee or a Viking beer.",
    alt: "Board games in the great hall",
    media: { type: "placeholder" },
  },
  {
    id: "info",
    kicker: "We'll point the way",
    title: "Visitor Information Center",
    body: "Maps, tips and friendly faces — whether you have an hour before your flight or a whole day.",
    alt: "The visitor information center",
    media: { type: "placeholder" },
  },
];

/** Swipe distance (px) that commits to a slide change. */
const SWIPE_THRESHOLD = 45;

/* ------------------------------------------------------------------ *
 * Hooks
 * ------------------------------------------------------------------ */

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

/** Subscribing via useSyncExternalStore keeps this SSR-safe and avoids a
 *  setState-in-effect cascade. The server snapshot is always "no preference",
 *  which matches the markup React sends down. */
function subscribeReducedMotion(onChange: () => void) {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {};
  const mq = window.matchMedia(REDUCED_QUERY);
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }
  // Safari <14
  mq.addListener(onChange);
  return () => mq.removeListener(onChange);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia(REDUCED_QUERY).matches;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
}

/* ------------------------------------------------------------------ *
 * Slide media
 * ------------------------------------------------------------------ */

function SlideMedia({
  slide,
  active,
  reduced,
  muted,
  registerVideo,
}: {
  slide: Slide;
  active: boolean;
  reduced: boolean;
  muted: boolean;
  registerVideo: (el: HTMLVideoElement | null) => void;
}) {
  const [failed, setFailed] = useState(false);
  const { media, title, alt } = slide;

  if (media.type === "placeholder" || failed) {
    return (
      <div className="ac-placeholder">
        <span>{title}</span>
      </div>
    );
  }

  if (media.type === "image") {
    return (
      <img className="ac-media" src={media.src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
    );
  }

  // Reduced motion: poster only, nothing moves.
  if (reduced) {
    return (
      <img className="ac-media" src={media.poster} alt={alt} loading="lazy" onError={() => setFailed(true)} />
    );
  }

  return (
    <video
      ref={registerVideo}
      className="ac-media"
      src={media.src}
      poster={media.poster}
      muted={muted}
      loop
      playsInline
      // Only the visible slide is allowed to start itself.
      autoPlay={active}
      preload={active ? "auto" : "none"}
      aria-label={alt}
      // The effect's play() can land before there is any data to play, and the
      // browser aborts it. Once the clip is actually ready, start it here.
      onCanPlay={(e) => {
        if (!active || reduced) return;
        const v = e.currentTarget;
        v.muted = muted;
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }}
      onError={() => setFailed(true)}
    />
  );
}

/* ------------------------------------------------------------------ *
 * Carousel
 * ------------------------------------------------------------------ */

export default function AttractionsCarousel() {
  const [index, setIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const reduced = usePrefersReducedMotion();
  const uid = useId();

  const videosRef = useRef<Array<HTMLVideoElement | null>>([]);
  const dragRef = useRef<{ x: number; y: number; dragging: boolean } | null>(null);

  const count = SLIDES.length;
  const clamp = useCallback((i: number) => Math.max(0, Math.min(count - 1, i)), [count]);
  const go = useCallback((i: number) => setIndex((prev) => clamp(typeof i === "number" ? i : prev)), [clamp]);
  const next = useCallback(() => setIndex((i) => clamp(i + 1)), [clamp]);
  const prev = useCallback(() => setIndex((i) => clamp(i - 1)), [clamp]);

  // Only the active slide plays. Everything else is paused and rewound so a
  // returning visitor sees the clip from the top.
  useEffect(() => {
    videosRef.current.forEach((v, i) => {
      if (!v) return;
      // iOS only honours inline autoplay when muted is set as a property.
      v.muted = muted;
      if (i === index && !reduced) {
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } else {
        v.pause();
        // Only rewind a clip that actually played. Touching currentTime on an
        // untouched element forces it to fetch, which would defeat
        // preload="none" and pull every clip down on first paint.
        if (v.readyState > 0 && v.currentTime > 0) {
          try {
            v.currentTime = 0;
          } catch {
            /* not seekable yet — harmless */
          }
        }
      }
    });
  }, [index, reduced, muted]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  // Pointer events cover touch, pen and mouse drag in one path.
  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { x: e.clientX, y: e.clientY, dragging: true };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d || !d.dragging) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    // Ignore mostly-vertical gestures so page scrolling still works.
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return;
    if (dx < 0) next();
    else prev();
  };

  const hasVideo = SLIDES.some((s) => s.media.type === "video");
  const current = SLIDES[index];

  return (
    <section className="ac-section">
      <style>{`
        .ac-section { background: #0d0c0a; border-top: 1px solid rgba(255,255,255,0.06); position: relative; z-index: 1; }
        .ac-wrap { max-width: 1080px; margin: 0 auto; padding: 56px 20px 72px; }

        .ac-eyebrow {
          margin: 0; font-size: 11px; letter-spacing: 0.24em; text-transform: uppercase;
          color: rgba(78,168,222,0.8); text-align: center;
        }
        /* Norse is single-weight 400 — never bold. */
        .ac-headline {
          margin: 16px 0 0; text-align: center;
          font-family: var(--font-display); font-weight: 400;
          font-size: clamp(28px, 4vw, 44px); line-height: 1.1; color: #fff;
        }

        .ac-stage { margin-top: 36px; display: flex; align-items: center; justify-content: center; gap: 16px; }

        .ac-viewport { overflow: hidden; width: 100%; max-width: 420px; border-radius: 10px; touch-action: pan-y; }
        .ac-track { display: flex; will-change: transform; }
        .ac-slide { flex: 0 0 100%; min-width: 0; }

        .ac-card {
          position: relative; border-radius: 10px; overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08); border-top: 3px solid ${GOLD};
          background: rgba(255,255,255,0.02);
          aspect-ratio: 4 / 5;
        }
        .ac-media { display: block; width: 100%; height: 100%; object-fit: cover; }

        .ac-placeholder {
          width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
          padding: 24px; text-align: center;
          background: radial-gradient(120% 90% at 50% 0%, rgba(212,168,67,0.07), transparent 70%), #14120f;
        }
        .ac-placeholder span {
          font-family: var(--font-display); font-weight: 400;
          font-size: clamp(18px, 4vw, 24px); line-height: 1.2; color: rgba(255,255,255,0.38);
        }

        .ac-caption {
          position: absolute; inset: auto 0 0 0; padding: 60px 20px 20px; text-align: left;
          background: linear-gradient(to top, rgba(8,7,6,0.94) 18%, rgba(8,7,6,0.72) 52%, transparent 100%);
        }
        .ac-kicker { margin: 0; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: ${GOLD}; }
        .ac-title {
          margin: 8px 0 0; font-family: var(--font-display); font-weight: 400;
          font-size: clamp(22px, 5vw, 28px); line-height: 1.15; color: #fff;
        }
        .ac-step { margin: 8px 0 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.75); }
        .ac-body { margin: 10px 0 0; font-size: 14px; line-height: 1.6; color: rgba(255,255,255,0.68); }

        /* Controls */
        .ac-arrow {
          flex: 0 0 auto; width: 44px; height: 44px; border-radius: 50%; cursor: pointer;
          display: none; align-items: center; justify-content: center;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(212,168,67,0.45);
          color: ${GOLD}; font-family: var(--font-display); font-weight: 400; font-size: 20px; line-height: 1;
        }
        .ac-arrow:hover:not(:disabled) { background: rgba(212,168,67,0.14); }
        .ac-arrow:disabled { opacity: 0.3; cursor: default; }
        @media (min-width: 768px) { .ac-arrow { display: flex; } }

        .ac-mute {
          position: absolute; top: 12px; right: 12px; z-index: 2;
          min-width: 44px; height: 32px; padding: 0 12px; border-radius: 16px; cursor: pointer;
          background: rgba(8,7,6,0.6); border: 1px solid rgba(255,255,255,0.18); color: #fff;
          font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase;
        }
        .ac-mute:hover { background: rgba(8,7,6,0.85); }

        .ac-below { margin-top: 22px; display: flex; flex-direction: column; align-items: center; gap: 14px; }
        .ac-dots { display: flex; gap: 0; justify-content: center; }
        /* 44px hit target, small visible dot inside it. */
        .ac-dot {
          width: 40px; height: 44px; padding: 0; border: 0; background: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
        }
        .ac-dot::before {
          content: ""; width: 7px; height: 7px; border-radius: 50%;
          background: rgba(255,255,255,0.28); transition: background 200ms ease, transform 200ms ease;
        }
        .ac-dot[aria-current="true"]::before { background: ${GOLD}; transform: scale(1.35); }

        .ac-count { font-size: 11px; letter-spacing: 0.18em; color: rgba(255,255,255,0.45); }

        /* Mobile: swipe is the primary control, so show a hint instead of arrows. */
        .ac-hint { font-size: 10px; letter-spacing: 0.18em; text-transform: uppercase; color: rgba(255,255,255,0.3); }
        @media (min-width: 768px) { .ac-hint { display: none; } }

        .ac-sr {
          position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
          overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
        }

        :focus-visible { outline: 2px solid ${GOLD}; outline-offset: 3px; }

        @media (prefers-reduced-motion: reduce) {
          .ac-track { transition: none !important; }
        }
      `}</style>

      <div className="ac-wrap">
        <p className="ac-eyebrow">INSIDE VÍKINGAHEIMAR</p>
        <h2 className="ac-headline">More than a museum.</h2>

        <div
          className="ac-stage"
          role="group"
          aria-roledescription="carousel"
          aria-label="Things to do at Víkingaheimar"
          tabIndex={0}
          onKeyDown={onKeyDown}
        >
          <button
            type="button"
            className="ac-arrow"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous attraction"
            aria-controls={`${uid}-track`}
          >
            ‹
          </button>

          <div
            className="ac-viewport"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => (dragRef.current = null)}
          >
            <div
              id={`${uid}-track`}
              className="ac-track"
              style={{
                transform: `translate3d(-${index * 100}%, 0, 0)`,
                transition: reduced ? "none" : "transform 420ms cubic-bezier(0.25,0.1,0.25,1)",
              }}
            >
              {SLIDES.map((s, i) => {
                const active = i === index;
                return (
                  <div
                    key={s.id}
                    className="ac-slide"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${count}: ${s.title}${s.step ? ` — ${s.step}` : ""}`}
                    aria-hidden={!active}
                  >
                    <div className="ac-card">
                      {active && hasVideo && s.media.type === "video" && (
                        <button
                          type="button"
                          className="ac-mute"
                          onClick={() => setMuted((m) => !m)}
                          aria-label={muted ? "Unmute video" : "Mute video"}
                        >
                          {muted ? "Sound on" : "Sound off"}
                        </button>
                      )}
                      <SlideMedia
                        slide={s}
                        active={active}
                        reduced={reduced}
                        muted={muted}
                        registerVideo={(el) => {
                          videosRef.current[i] = el;
                        }}
                      />
                      <div className="ac-caption">
                        <p className="ac-kicker">{s.kicker}</p>
                        <h3 className="ac-title">{s.title}</h3>
                        {s.step && <p className="ac-step">{s.step}</p>}
                        <p className="ac-body">{s.body}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            className="ac-arrow"
            onClick={next}
            disabled={index === count - 1}
            aria-label="Next attraction"
            aria-controls={`${uid}-track`}
          >
            ›
          </button>
        </div>

        <div className="ac-below">
          {/* Plain buttons, not a tablist: the slides are groups rather than
              tabpanels, so tab/tablist roles would be a mismatch. */}
          <div className="ac-dots" role="group" aria-label="Choose an attraction">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className="ac-dot"
                aria-current={i === index ? "true" : undefined}
                aria-label={`Go to slide ${i + 1}: ${s.title}${s.step ? ` — ${s.step}` : ""}`}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <span className="ac-count">
            {index + 1} / {count}
          </span>
          <span className="ac-hint">Swipe for more</span>
        </div>

        {/* Announces the position to screen readers without moving focus. */}
        <div className="ac-sr" aria-live="polite" aria-atomic="true">
          {`Slide ${index + 1} of ${count}: ${current.title}${current.step ? ` — ${current.step}` : ""}`}
        </div>
      </div>
    </section>
  );
}
