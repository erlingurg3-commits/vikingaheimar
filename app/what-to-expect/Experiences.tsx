"use client";

/**
 * Experiences — "INSIDE VÍKINGAHEIMAR" band for /what-to-expect.
 *
 * Everything editable lives in the two lists below (EXPERIENCES, GALLERY).
 * Rows alternate media left/right on desktop and stack media-first on mobile.
 *
 * Media kinds:
 *   image       → <img loading="lazy">
 *   video       → muted/looping autoplay video, poster under reduced motion
 *   placeholder → soft dark panel showing the row title (never a broken image)
 *
 * A media file that fails to load falls back to the placeholder panel too, so a
 * missing/renamed photo degrades quietly instead of showing a torn-image icon.
 */

import React, { useEffect, useRef, useState } from "react";
import { useScrollReveal } from "@/app/components/hooks/useScrollReveal";

/* ------------------------------------------------------------------ *
 * CONTENT — edit here
 * ------------------------------------------------------------------ */

type Media =
  | { type: "image"; src: string; alt: string }
  | { type: "video"; src: string; poster?: string; alt?: string }
  | { type: "placeholder" };

type Experience = {
  kicker: string;
  title: string;
  body: string;
  media: Media;
};

const EXPERIENCES: Experience[] = [
  {
    kicker: "Step aboard",
    title: "Step On Board the Ship",
    body: "Climb the gangway and stand on the deck of the Íslendingur — the Viking ship that truly crossed the Atlantic. Feel the timber underfoot and look up at the mast.",
    media: { type: "image", src: "/experiences/ship.jpg", alt: "The Íslendingur Viking ship" },
  },
  {
    kicker: "Say cheese, warrior",
    title: "The Photobooth",
    body: "Become a Viking — helmet, shield, the works. Strike a pose and take the saga home with you.",
    media: {
      // The full ~50s reel, with sound. The old silent cut is kept on disk:
      // src: "/experiences/photobooth.mp4",
      type: "video",
      src: "/experiences/photobooth-full.mp4",
      poster: "/experiences/photobooth.jpg",
      alt: "Visitors dressed as Vikings in the photobooth",
    },
  },
  {
    kicker: "Rest and refuel",
    title: "The Café",
    body: "A variety of coffee, hot chocolate, and fresh, delicious pastries — a warm place to rest your legs after the voyage.",
    media: { type: "image", src: "/experiences/cafe.jpg", alt: "The Víkingaheimar café" },
  },
  {
    kicker: "Pull up a bench",
    title: "Games in the Great Hall",
    body: "Our main hall is stocked with board games. Sit down, roll the dice and relax with a warm coffee or a Viking beer — no rush, the longship isn't going anywhere.",
    media: { type: "placeholder" },
  },
  {
    kicker: "We'll point the way",
    title: "Visitor Information Center",
    body: "Maps, tips, and friendly faces to point you onward — whether you have an hour before your flight or a whole day on Reykjanes.",
    media: { type: "placeholder" },
  },
];

const GALLERY = [
  { src: "/experiences/gallery-ship.jpg", alt: "The Íslendingur arriving in New York" },
  { src: "/experiences/gallery-weapons.jpg", alt: "Viking weapons on display" },
  { src: "/experiences/gallery-children.jpg", alt: "The children's corner" },
];

/* To turn a gallery tile into a YouTube/Vimeo embed later, swap the <img> in the
 * tile for an iframe inside the same rounded panel:
 *
 *   <div className="exp-tile">
 *     <iframe
 *       src="https://www.youtube.com/embed/VIDEO_ID?rel=0"
 *       title="Víkingaheimar — walkthrough"
 *       loading="lazy"
 *       allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
 *       allowFullScreen
 *       style={{ width: "100%", height: "100%", border: 0, display: "block" }}
 *     />
 *   </div>
 *
 * (Vimeo: https://player.vimeo.com/video/VIDEO_ID)
 */

/* ------------------------------------------------------------------ *
 * Media
 * ------------------------------------------------------------------ */

const GOLD = "#d4a843";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    // Safari <14 uses the deprecated listener API.
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);
  return reduced;
}

function PlaceholderPanel({ title }: { title: string }) {
  return (
    <div className="exp-placeholder">
      <span>{title}</span>
    </div>
  );
}

/* Only one experience video may carry sound at a time. Each video registers its
 * own setter here; unmuting one mutes every other, so scrolling the page never
 * turns into a shouting match. */
type SoundSetter = (on: boolean) => void;
const soundSubs = new Set<SoundSetter>();
function claimSound(mine: SoundSetter) {
  soundSubs.forEach((fn) => fn(fn === mine));
}

function SpeakerIcon({ on }: { on: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M4 9.5 h3.2 L12 5.5 v13 L7.2 14.5 H4 Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {on ? (
        <>
          <path d="M15.6 9.2 a4 4 0 0 1 0 5.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18.2 6.8 a7.6 7.6 0 0 1 0 10.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </>
      ) : (
        <path d="M16 9.5 L21 14.5 M21 9.5 L16 14.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  );
}

function ExperienceMedia({ media, title }: { media: Media; title: string }) {
  const [failed, setFailed] = useState(false);
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  // Join the sound bus so another video unmuting can mute this one.
  useEffect(() => {
    soundSubs.add(setSoundOn);
    return () => {
      soundSubs.delete(setSoundOn);
    };
  }, []);

  // Play only while the video is actually on screen — keeps five videos on one
  // page from all decoding at once.
  useEffect(() => {
    const v = videoRef.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [media]);

  // iOS only honours inline autoplay when `muted` is set as a property, not
  // just as an attribute — React renders the attribute, so we set it here too.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !soundOn;

    // Reduced motion: hold on the poster until the visitor asks for sound.
    const shouldPlay = inView && (soundOn || !reduced);
    if (shouldPlay) {
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      v.pause();
      // Scrolled away with the sound on — hand the channel back.
      if (!inView && soundOn) setSoundOn(false);
    }
  }, [inView, reduced, soundOn, media]);

  const toggleSound = () => {
    const v = videoRef.current;
    const next = !soundOn;
    if (next) claimSound(setSoundOn);
    else setSoundOn(false);
    // Unmute and play inside the click itself — browsers only grant audio
    // playback on a real user gesture, and the effect above runs a tick later.
    if (v) {
      v.muted = !next;
      if (next) {
        const p = v.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
    }
  };

  if (media.type === "placeholder" || failed) {
    return <PlaceholderPanel title={title} />;
  }

  if (media.type === "video") {
    return (
      <>
        <video
          ref={videoRef}
          className="exp-media"
          src={media.src}
          poster={media.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={media.alt ?? title}
          onError={() => setFailed(true)}
        />
        <button type="button" className="exp-sound" onClick={toggleSound} aria-pressed={soundOn}>
          <SpeakerIcon on={soundOn} />
          <span>{soundOn ? "Sound on" : "Tap for sound"}</span>
        </button>
      </>
    );
  }

  return (
    <img
      className="exp-media"
      src={media.src}
      alt={media.alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

/* ------------------------------------------------------------------ *
 * Rows
 * ------------------------------------------------------------------ */

function ExperienceRow({ item, index }: { item: Experience; index: number }) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.12 });
  const mediaRight = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`exp-row${mediaRight ? "" : " exp-row--flip"}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : "translateY(28px)",
        transition: "opacity 800ms ease, transform 800ms ease",
      }}
    >
      <div className="exp-copy">
        <p className="exp-kicker">{item.kicker}</p>
        <h3 className="exp-title">{item.title}</h3>
        <p className="exp-body">{item.body}</p>
      </div>
      <div className="exp-panel">
        <ExperienceMedia media={item.media} title={item.title} />
      </div>
    </div>
  );
}

function GalleryBand() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : "translateY(28px)",
        transition: "opacity 800ms ease, transform 800ms ease",
      }}
    >
      <p className="exp-eyebrow" style={{ textAlign: "center" }}>
        SEE IT FOR YOURSELF
      </p>
      <div className="exp-gallery">
        {GALLERY.map((tile) => (
          <GalleryTile key={tile.src} src={tile.src} alt={tile.alt} />
        ))}
      </div>
    </div>
  );
}

function GalleryTile({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="exp-tile">
      {failed ? (
        <PlaceholderPanel title={alt} />
      ) : (
        <img className="exp-media" src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Section
 * ------------------------------------------------------------------ */

export default function Experiences() {
  return (
    <section
      style={{
        background: "#0d0c0a",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        position: "relative",
        zIndex: 1,
      }}
    >
      <style>{`
        .exp-wrap { max-width: 1080px; margin: 0 auto; padding: 88px 32px 96px; }

        .exp-eyebrow {
          margin: 0;
          font-size: 11px;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          color: rgba(78,168,222,0.8);
        }

        .exp-headline {
          margin: 18px 0 0;
          font-family: var(--font-display);
          font-weight: 400;
          font-size: clamp(30px, 4vw, 48px);
          line-height: 1.1;
          color: #ffffff;
        }

        .exp-rows { margin-top: 72px; display: flex; flex-direction: column; gap: 88px; }

        .exp-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
        }
        /* Odd rows put the media on the left, copy on the right. */
        .exp-row--flip .exp-copy { order: 2; }
        .exp-row--flip .exp-panel { order: 1; }

        .exp-kicker {
          margin: 0;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: ${GOLD};
        }

        /* Norse is single-weight 400 — never bold. */
        .exp-title {
          margin: 14px 0 0;
          font-family: var(--font-display);
          font-weight: 400;
          font-size: clamp(28px, 3.5vw, 44px);
          line-height: 1.12;
          color: #ffffff;
        }

        .exp-body {
          margin: 18px 0 0;
          max-width: 460px;
          font-size: 16px;
          line-height: 1.7;
          color: rgba(255,255,255,0.6);
        }

        .exp-panel, .exp-tile {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
          border-top: 3px solid ${GOLD};
          background: rgba(255,255,255,0.02);
        }
        /* Portrait panels — the photobooth reel is shot vertical (900x1600), so
         * it fills these. The landscape ship/café photos centre-crop. */
        .exp-panel { aspect-ratio: 4 / 5; }
        .exp-tile { aspect-ratio: 16 / 9; }

        .exp-sound {
          position: absolute;
          right: 12px;
          bottom: 12px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 14px;
          border-radius: 999px;
          border: 1px solid rgba(212,168,67,0.55);
          background: rgba(10,8,6,0.72);
          backdrop-filter: blur(6px);
          color: ${GOLD};
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 200ms ease, color 200ms ease, border-color 200ms ease;
        }
        .exp-sound:hover {
          background: rgba(212,168,67,0.2);
          border-color: ${GOLD};
          color: #ffffff;
        }
        .exp-sound[aria-pressed="true"] {
          border-color: ${GOLD};
          color: #ffffff;
          background: rgba(212,168,67,0.24);
        }

        .exp-media {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .exp-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          text-align: center;
          background:
            radial-gradient(120% 90% at 50% 0%, rgba(212,168,67,0.07), transparent 70%),
            #14120f;
        }
        .exp-placeholder span {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: clamp(18px, 2vw, 24px);
          line-height: 1.2;
          color: rgba(255,255,255,0.38);
        }

        .exp-see { margin-top: 104px; }

        .exp-gallery {
          margin-top: 28px;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        @media (max-width: 767px) {
          .exp-wrap { padding: 64px 20px 72px; }
          .exp-rows { margin-top: 48px; gap: 64px; }
          /* Stack media first on mobile, regardless of desktop side. */
          .exp-row { grid-template-columns: 1fr; gap: 24px; }
          .exp-row .exp-copy, .exp-row--flip .exp-copy { order: 2; }
          .exp-row .exp-panel, .exp-row--flip .exp-panel { order: 1; }
          .exp-body { max-width: none; }
          .exp-see { margin-top: 72px; }
          .exp-gallery { grid-template-columns: 1fr; }
        }

        @media (prefers-reduced-motion: reduce) {
          .exp-row, .exp-see > div { transition: none !important; }
          .exp-sound { transition: none !important; }
        }
      `}</style>

      <div className="exp-wrap">
        {/* Intro band — this eyebrow + headline now lead the page itself in
            WhatToExpectClient, so they are no longer repeated here.
            <p className="exp-eyebrow">INSIDE VÍKINGAHEIMAR</p>
            <h2 className="exp-headline">More than a museum.</h2>
        */}

        {/* Experience rows */}
        <div className="exp-rows">
          {EXPERIENCES.map((item, i) => (
            <ExperienceRow key={item.title} item={item} index={i} />
          ))}
        </div>

        {/* See it for yourself */}
        <div className="exp-see">
          <GalleryBand />
        </div>
      </div>
    </section>
  );
}
