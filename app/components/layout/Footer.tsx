"use client";

import Link from "next/link";
import Container from "@/app/components/primitives/Container";
import TodayHours from "@/app/components/TodayHours";
import { getSeasonalLabel, SEASONAL_NOTE } from "@/lib/hours";

export default function Footer({ todayHoursLabel }: { todayHoursLabel: string }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: "#0d0c0a" }}>
      {/* Subtle top rule */}
      <div style={{ height: 1, background: "rgba(255,255,255,0.08)" }} />

      {/* Main Footer Content */}
      <Container size="xl" className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 lg:gap-20 text-center md:text-center">
          <div className="space-y-5 mx-auto">
            <h3
              className="font-display"
              style={{
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.85)",
                marginBottom: 20,
              }}
            >
              Víkingaheimar
            </h3>
            <p className="text-sm leading-relaxed max-w-[28ch]" style={{ color: "rgba(255,255,255,0.40)" }}>
              A cultural institution preserving authentic Viking heritage in Iceland.
            </p>
          </div>

          <div className="space-y-5 mx-auto">
            <h4
              className="font-display"
              style={{
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.85)",
                marginBottom: 20,
              }}
            >
              Location
            </h4>
            <div className="space-y-3 text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.40)" }}>
              <p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=V%C3%ADkingabraut+1%2C+260+Reykjanesb%C3%A6r%2C+Iceland"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "rgba(255,255,255,0.40)", transition: "color 250ms" }}
                >
                  Víkingabraut 1, 260 Reykjanesbær, Iceland
                </a>
              </p>
              <p>
                <a href="tel:+3544222000" style={{ color: "rgba(255,255,255,0.40)", transition: "color 250ms" }}>
                  +354 422 2000
                </a>
              </p>
              <p>
                <a href="mailto:info@vikingworld.is" style={{ color: "rgba(255,255,255,0.40)", transition: "color 250ms" }}>
                  info@vikingworld.is
                </a>
              </p>
              <p>
                <TodayHours label={todayHoursLabel} />
              </p>
              <p>{getSeasonalLabel()}</p>
              <p style={{ fontSize: 12, opacity: 0.8 }}>{SEASONAL_NOTE}</p>
            </div>
          </div>

          <div className="space-y-5 mx-auto">
            <h4
              className="font-display"
              style={{
                fontSize: 13,
                fontWeight: 400,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.85)",
                marginBottom: 20,
              }}
            >
              Explore
            </h4>
            <ul className="space-y-3 text-sm" style={{ color: "rgba(255,255,255,0.40)" }}>
              <li>
                <Link href="/booking" style={{ color: "rgba(255,255,255,0.40)", transition: "color 250ms" }}>
                  Tickets
                </Link>
              </li>
              <li>
                <Link href="/groups/events" style={{ color: "rgba(255,255,255,0.40)", transition: "color 250ms" }}>
                  Groups &amp; Events
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Footer Bottom */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <Container size="xl" className="py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
            <div>
              <p className="text-xs" style={{ color: "rgba(255,255,255,0.30)" }}>
                &copy; {currentYear} Víkingaheimar. All rights reserved.
              </p>
              <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.22)" }}>
                Kt. 660326-1970 · VSK nr. 161019
              </p>
            </div>
            {/* Legal links hidden until the pages are written — restore when
                /privacy, /terms and /cookies exist.
            <div className="flex items-center justify-center md:justify-end gap-6 text-xs" style={{ color: "rgba(255,255,255,0.30)" }}>
              <Link href="/privacy" style={{ color: "rgba(255,255,255,0.30)", transition: "color 250ms" }}>
                Privacy Policy
              </Link>
              <Link href="/terms" style={{ color: "rgba(255,255,255,0.30)", transition: "color 250ms" }}>
                Terms of Service
              </Link>
              <Link href="/cookies" style={{ color: "rgba(255,255,255,0.30)", transition: "color 250ms" }}>
                Cookie Policy
              </Link>
            </div>
            */}
          </div>
        </Container>
      </div>
    </footer>
  );
}
