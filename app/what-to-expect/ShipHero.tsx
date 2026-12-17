"use client";

import React from "react";
import ShipHeroArt from "./ShipHeroArt";

/**
 * The sticky ship layer — column 2 on desktop, a 4:3 crop above the copy on
 * phones. It draws nothing itself: every stroke and every transform inside is
 * a function of the --p / --v / --i variables that useScrollScene writes onto
 * the .scene ancestor. See islendingur-hero.css.
 */
export default function ShipHero() {
  return (
    <div className="scene-ship" aria-hidden="true">
      <div className="scene-ship-art art" id="hero-art">
        <ShipHeroArt />
      </div>
    </div>
  );
}
