"use client";

import React from "react";
// import Link from "next/link";
import HeroButton from "@/app/components/ui/HeroButton";
import { trackBookTicketsClick } from "@/lib/analytics";
// The activities are the loud, scrollable body of the page again — the
// AttractionsCarousel experiment is kept on disk but no longer rendered.
// import AttractionsCarousel from "./AttractionsCarousel";
import Experiences from "./Experiences";
import FactsCarousel from "./FactsCarousel";
// The ship scene paired with the old scrolling trivia list. The facts are now a
// swipe deck below the activities, so the scene (and its scroll machinery) is
// parked. All of these files are still on disk.
// import ShipHero from "./ShipHero";
// import { useScrollScene } from "./useScrollScene";
// import ShipArt from "./art/ShipArt";
// import HelmsmanArt from "./art/HelmsmanArt";
// import ShipwrightArt from "./art/ShipwrightArt";
// import OakAndNailsArt from "./art/OakAndNailsArt";
// import CourseArt from "./art/CourseArt";
// import VoyageDaysArt from "./art/VoyageDaysArt";
// import "./islendingur-hero.css";

// The HOOKS list moved to ./FactsCarousel.tsx, which now owns and exports it —
// one source of truth for the questions. The per-hook spot illustrations (`art`)
// are not used by the text-only deck; the art components remain in ./art/.

/* The old scrolling row. Superseded by the FactsCarousel deck.
//
// function Row({
//   n,
//   q,
//   hook,
//   art: Art,
//   wide,
//   rowRef,
// }: {
//   n: string;
//   q: string;
//   hook: string;
//   art?: React.ComponentType;
//   wide?: boolean;
//   rowRef: (el: HTMLElement | null) => void;
// }) {
//   return (
//     <li className="row" ref={rowRef}>
//       {Art && (
//         <div className={`row-art${wide ? " wide" : ""}`} aria-hidden="true">
//           <Art />
//         </div>
//       )}
//       <span className="row-n font-display">{n}</span>
//       <h2 className="row-q">{q}</h2>
//       <p className="row-a">{hook}</p>
//       <Link href={`/vikings?ask=${encodeURIComponent(q)}#gunnbjorn`} className="row-link font-display">
//         Ask Gunnbjörn →
//       </Link>
//     </li>
//   );
// }
*/

export default function WhatToExpectClient() {
  // const { sceneRef, registerRow } = useScrollScene();

  return (
    <main style={{ background: "#0d0c0a", minHeight: "100vh" }}>
      {/* Page intro — speaks to the activities, which lead the page. */}
      <section style={{ background: "#0d0c0a" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "88px 24px 0", textAlign: "center" }}>
          <p style={{ color: "rgba(78,168,222,0.80)", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.25em" }}>
            Inside Víkingaheimar
          </p>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "clamp(34px,5vw,56px)", lineHeight: 1.08, color: "#ffffff", marginTop: 18 }}>
            More than a museum.
          </h1>
          <p style={{ margin: "18px auto 0", maxWidth: 560, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.6)" }}>
            Climb aboard a ship that crossed the Atlantic, dress as a Viking,
            roll the dice in the great hall. Here is what a visit actually looks
            like.
          </p>
        </div>
      </section>

      {/* The activities — the loud, scrollable main body. */}
      <Experiences />

      {/* The trivia hooks, as a swipe deck so they never add to the scroll. */}
      <section style={{ background: "#0d0c0a", borderTop: "1px solid rgba(255,255,255,0.06)", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "80px 24px 0", textAlign: "center" }}>
          <p style={{ color: "rgba(78,168,222,0.80)", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.25em" }}>
            And a few things that&apos;ll surprise you
          </p>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "clamp(30px,4.2vw,46px)", lineHeight: 1.08, color: "#ffffff", marginTop: 18 }}>
            Questions you&apos;ll leave answered.
          </h2>
          <p style={{ margin: "18px auto 44px", maxWidth: 560, fontSize: 16, lineHeight: 1.7, color: "rgba(255,255,255,0.6)" }}>
            Every object in Víkingaheimar carries a story. Press through a few
            that catch people off guard — then come and stand where the answers
            live.
          </p>
        </div>
        <div style={{ paddingBottom: 88 }}>
          <FactsCarousel />
        </div>
      </section>

      {/* The old ship scene + scrolling hooks list. Replaced by the deck above.
//
//       <section className="scene" ref={sceneRef} style={{ "--p": 0, "--v": 0, "--dir": 0, "--i": 0 } as React.CSSProperties}>
//         <noscript>
//           <style>{`.scene{--p:1 !important;--i:1 !important}.row{--draw:1 !important}`}</style>
//         </noscript>
//
//         <ShipHero />
//
//         <div className="scene-copy">
//           <ol className="rows">
//             {HOOKS.map((h, i) => (
//               <Row
//                 key={h.q}
//                 n={String(i + 1).padStart(2, "0")}
//                 q={h.q}
//                 hook={h.hook}
//                 art={h.art}
//                 wide={h.wide}
//                 rowRef={registerRow(i)}
//               />
//             ))}
//           </ol>
//         </div>
//       </section>
//
//       <AttractionsCarousel />
      */}

      {/* Bottom CTA */}
      <section style={{ borderTop: "1px solid rgba(255,255,255,0.06)", position: "relative", zIndex: 1, background: "#0d0c0a" }}>
        <div
          style={{
            maxWidth: 1080,
            margin: "0 auto",
            paddingTop: 72,
            paddingBottom: 96,
            paddingLeft: 32,
            paddingRight: 32,
            textAlign: "center",
          }}
        >
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 400, fontSize: "clamp(28px,4vw,44px)", lineHeight: 1.1, color: "#ffffff", maxWidth: 620, margin: "0 auto" }}>
            The rest of the story is waiting in Njarðvík.
          </h2>
          <div style={{ marginTop: 36, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "center" }}>
            <HeroButton href="/booking" label="BOOK TICKETS" onClick={() => trackBookTicketsClick({ source: "what-to-expect-cta" })} />
            <HeroButton href="/vikings#gunnbjorn" label="MEET GUNNBJÖRN" variant="frost" />
          </div>
        </div>
      </section>
    </main>
  );
}
