"use client";

/**
 * FactsCarousel — the trivia hooks as a "press next" swipe deck.
 *
 * These hooks used to be a long scrolling <ol> inside WhatToExpectClient. The
 * activities (Experiences) are now the loud, scrollable body of the page, so the
 * facts were moved down here into one portrait card at a time — quick to flick
 * through, and it barely lengthens the page.
 *
 * The canonical HOOKS list lives here now and is exported, so there is still a
 * single source of truth for the questions.
 */

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";

const GOLD = "#d4a843";

export type Hook = { q: string; hook: string };

/* ------------------------------------------------------------------ *
 * CONTENT — edit here
 * ------------------------------------------------------------------ */

// Hooks drawn from Gunnbjörn's knowledge base — question + a one-line tease.
// The full answer is deliberately held for the visit.
export const HOOKS: Hook[] = [
  {
    q: "Why is every Viking you've seen wearing a helmet they never owned?",
    hook: "Not one horned helmet has ever been found in Viking soil — only a single plain iron helm survives.",
  },
  {
    q: "A hand-built Viking ship crossed the Atlantic to America — in the year 2000.",
    hook: "Made with ancient techniques by a single Icelandic shipwright, the Íslendingur retraced Leif Eiriksson's voyage a thousand years on. She's the reason this museum exists.",
  },
  {
    q: "Who reached America five centuries before Columbus?",
    hook: "The Norse did — and a windswept site in Newfoundland proves it.",
  },
  {
    q: "A sword could cost you sixteen cows. So who actually got to fight?",
    hook: "What a warrior carried told you exactly who he was.",
  },
  {
    q: "30,000 iron rings. Six months of a smith's life. For one shirt.",
    hook: "Only the richest raiders wore mail — see what it took to armour a Viking.",
  },
  {
    q: "The most feared bodyguards in the medieval world were… Vikings?",
    hook: "They guarded the Emperor of Constantinople for nearly four centuries.",
  },
  {
    q: "You can eat a thousand-year-old Viking recipe for breakfast tomorrow.",
    hook: "Skyr is still made in Iceland exactly as the Vikings made it.",
  },
  {
    q: "How did a Buddha from India end up in a Viking grave?",
    hook: "Norse trade routes ran further than you'd ever guess — as far as Baghdad.",
  },
  {
    q: "Every sail that crossed the ocean was made by a woman.",
    hook: "The voyages don't happen without them — and one Norse woman sailed to America and back.",
  },
  {
    q: "An entire alphabet older than England, carved into stone and bone.",
    hook: "The runes recorded laws, memorials, love notes — and insults.",
  },
];

/* ------------------------------------------------------------------ *
 * Icon
 * ------------------------------------------------------------------ */

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d={back ? "M15 5 L8 12 L15 19" : "M9 5 L16 12 L9 19"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Deck
 * ------------------------------------------------------------------ */

export default function FactsCarousel() {
  const [index, setIndex] = useState(0);
  // Which way we last travelled, so the incoming card slides in from that side.
  const [dir, setDir] = useState(1);
  const touchX = useRef<number | null>(null);
  const count = HOOKS.length;

  const go = useCallback(
    (next: number, direction: number) => {
      setDir(direction);
      // Wrap around — it is a deck, not a list with an end.
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const prev = useCallback(() => go(index - 1, -1), [go, index]);
  const next = useCallback(() => go(index + 1, 1), [go, index]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  // Touch flick — anything under 40px is treated as a tap, not a swipe.
  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchX.current;
    touchX.current = null;
    if (start == null) return;
    const delta = (e.changedTouches[0]?.clientX ?? start) - start;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) next();
    else prev();
  };

  const item = HOOKS[index];

  return (
    <div
      className="fact-deck"
      data-dir={dir}
      role="region"
      aria-roledescription="carousel"
      aria-label="Things that will surprise you"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <style>{`
        .fact-deck {
          max-width: 1080px;
          margin: 0 auto;
          padding: 0 24px;
          outline: none;
        }
        .fact-deck:focus-visible {
          outline: 1px solid rgba(78,168,222,0.5);
          outline-offset: 12px;
          border-radius: 4px;
        }

        .fact-stage {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
        }

        .fact-viewport { flex: 0 1 440px; min-width: 0; }

        /* Portrait card — text only, so it stays compact and quick to flick. */
        .fact-card {
          position: relative;
          display: flex;
          flex-direction: column;
          aspect-ratio: 4 / 5;
          padding: 34px 30px 28px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          border-top: 3px solid ${GOLD};
          background:
            radial-gradient(120% 80% at 50% 0%, rgba(212,168,67,0.07), transparent 70%),
            #14120f;
          animation: factIn 320ms ease both;
        }
        .fact-deck[data-dir="-1"] .fact-card { animation-name: factInBack; }

        @keyframes factIn {
          from { opacity: 0; transform: translateX(22px); }
          to   { opacity: 1; transform: none; }
        }
        @keyframes factInBack {
          from { opacity: 0; transform: translateX(-22px); }
          to   { opacity: 1; transform: none; }
        }

        .fact-n {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: 13px;
          letter-spacing: 0.18em;
          color: rgba(212,168,67,0.75);
        }

        /* Norse is single-weight 400 — never bold. */
        .fact-q {
          margin: 16px 0 0;
          font-family: var(--font-display);
          font-weight: 400;
          font-size: clamp(22px, 2.6vw, 30px);
          line-height: 1.16;
          color: #ffffff;
        }

        .fact-a {
          margin: 16px 0 0;
          font-size: 15px;
          line-height: 1.66;
          color: rgba(255,255,255,0.6);
        }

        .fact-link {
          margin-top: auto;
          padding-top: 20px;
          font-family: var(--font-display);
          font-weight: 400;
          font-size: 15px;
          letter-spacing: 0.04em;
          color: ${GOLD};
          text-decoration: none;
        }
        .fact-link:hover { color: #ffffff; }

        .fact-arrow {
          flex: 0 0 auto;
          width: 44px;
          height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          border: 1px solid rgba(212,168,67,0.45);
          background: rgba(212,168,67,0.06);
          color: ${GOLD};
          cursor: pointer;
          transition: background 200ms ease, color 200ms ease, border-color 200ms ease;
        }
        .fact-arrow:hover {
          background: rgba(212,168,67,0.16);
          border-color: ${GOLD};
          color: #ffffff;
        }

        .fact-dots {
          margin: 24px 0 0;
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          justify-content: center;
        }
        .fact-dot {
          width: 8px;
          height: 8px;
          padding: 0;
          border-radius: 50%;
          border: 1px solid rgba(212,168,67,0.5);
          background: transparent;
          cursor: pointer;
          transition: background 200ms ease, transform 200ms ease;
        }
        .fact-dot[aria-current="true"] {
          background: ${GOLD};
          transform: scale(1.25);
        }

        .fact-count {
          margin: 14px 0 0;
          text-align: center;
          font-size: 11px;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.35);
        }

        .fact-sr {
          position: absolute;
          width: 1px; height: 1px;
          margin: -1px; padding: 0;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
          border: 0;
        }

        @media (max-width: 767px) {
          .fact-deck { padding: 0 20px; }
          /* Arrows drop below the card on phones — swipe is the main gesture. */
          .fact-stage { flex-wrap: wrap; gap: 14px; justify-content: center; }
          .fact-viewport { flex: 1 1 100%; order: 1; }
          .fact-arrow--prev { order: 2; }
          .fact-arrow--next { order: 3; }
          .fact-card { aspect-ratio: auto; min-height: 330px; padding: 28px 24px 24px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .fact-card { animation: none !important; }
          .fact-arrow, .fact-dot { transition: none !important; }
        }
      `}</style>

      <div className="fact-stage">
        <button
          type="button"
          className="fact-arrow fact-arrow--prev"
          onClick={prev}
          aria-label="Previous fact"
        >
          <Chevron back />
        </button>

        <div className="fact-viewport" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          {/* Keyed on index so the slide-in animation replays on every change. */}
          <div
            key={index}
            className="fact-card"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
          >
            <span className="fact-n">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="fact-q">{item.q}</h3>
            <p className="fact-a">{item.hook}</p>
            <Link
              href={`/vikings?ask=${encodeURIComponent(item.q)}#gunnbjorn`}
              className="fact-link"
            >
              Ask Gunnbjörn →
            </Link>
          </div>
        </div>

        <button
          type="button"
          className="fact-arrow fact-arrow--next"
          onClick={next}
          aria-label="Next fact"
        >
          <Chevron />
        </button>
      </div>

      <div className="fact-dots">
        {HOOKS.map((h, i) => (
          <button
            key={h.q}
            type="button"
            className="fact-dot"
            aria-current={i === index}
            aria-label={`Go to fact ${i + 1}`}
            onClick={() => go(i, i >= index ? 1 : -1)}
          />
        ))}
      </div>

      <p className="fact-count" aria-hidden="true">
        {index + 1} / {count}
      </p>

      {/* Position announcement for screen readers. */}
      <div className="fact-sr" aria-live="polite" aria-atomic="true">
        {`Fact ${index + 1} of ${count}`}
      </div>
    </div>
  );
}
