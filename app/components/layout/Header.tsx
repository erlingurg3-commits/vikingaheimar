"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Container from "@/app/components/primitives/Container";
// Analytics on the header CTAs (added 2026-08-25)
import { trackBookTicketsClick } from "@/lib/analytics";

const NAV_ITEMS = [
  { label: "The Saga", href: "/saga" },
  { label: "Visit", href: "/visit" },
  { label: "The Vikings", href: "/vikings" },
  // { label: "What to Expect", href: "/what-to-expect" }, // removed from nav
] as const;

export default function Header() {
  const pathname = usePathname() ?? "";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const isHomepage = pathname === "/";
  const isTransparent = false; // Always opaque on load (no invisible nav)

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-[1030]"
        style={{
          background: isTransparent ? "transparent" : "#f5f3ee",
          borderBottom: "none",
          boxShadow: "none",
          transition: "background 600ms ease, border-color 600ms ease, box-shadow 600ms ease",
        }}
      >
        <Container size="xl" className="h-16 flex items-center justify-between">
          {/* Logo + brand link */}
          <Link
            href="/"
            className="font-display focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm inline-flex items-center gap-2"
            style={{
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              textDecoration: "none",
              color: isTransparent ? "#ffffff" : "#1a1a1a",
              transition: "color 600ms ease",
              background: "transparent",
              padding: "6px 10px",
              borderRadius: 4,
            }}
          >
            <Image
              src="/logo.png"
              alt="Víkingaheimar logo"
              width={44}
              height={44}
              style={{ display: "block", objectFit: "contain" }}
            />
            VÍKINGAHEIMAR
          </Link>

          {/* Desktop nav — center */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="font-text relative focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
                  style={{
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: isTransparent
                      ? active ? "#ffffff" : "rgba(255,255,255,0.75)"
                      : active ? "#1a1a1a" : "#7a7672",
                    transition: "color 600ms ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = isTransparent ? "#ffffff" : "#1a1a1a";
                  }}
                  onMouseLeave={(e) => {
                    if (active) return;
                    e.currentTarget.style.color = isTransparent ? "rgba(255,255,255,0.75)" : "#7a7672";
                  }}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                  <span
                    style={{
                      position: "absolute",
                      bottom: -8,
                      left: 0,
                      height: 2,
                      width: active ? "100%" : "0%",
                      background: isTransparent ? "#ffffff" : "#4ea8de",
                      boxShadow: active ? "0 2px 8px rgba(78,168,222,0.40)" : "none",
                      transition: "width 300ms ease, background 600ms ease",
                    }}
                  />
                </Link>
              );
            })}

            {/* Groups & Events — secondary (outlined) so Book Your Raid stays the primary CTA */}
            <Link
              href="/groups/events"
              aria-current={isActive("/groups/events") ? "page" : undefined}
              className="font-text focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                padding: "6px 16px",
                borderRadius: 2,
                background: "transparent",
                border: isTransparent
                  ? "1px solid rgba(255,255,255,0.35)"
                  : "1px solid rgba(26,26,26,0.20)",
                color: isTransparent ? "rgba(255,255,255,0.90)" : "#1a1a1a",
                transition: "all 400ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = isTransparent ? "#ffffff" : "#1a1a1a";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = isTransparent
                  ? "rgba(255,255,255,0.35)"
                  : "rgba(26,26,26,0.20)";
              }}
            >
              Groups &amp; Events
            </Link>

            {/* Book Your Raid — CTA style */}
            <Link
              href="/booking"
              onClick={() => trackBookTicketsClick({ source: "header-desktop" })}
              className="font-text focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm"
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                padding: "6px 16px",
                borderRadius: 2,
                background: isTransparent ? "rgba(78,168,222,0.15)" : "rgba(78,168,222,0.08)",
                border: isTransparent
                  ? "1px solid rgba(78,168,222,0.30)"
                  : "1px solid rgba(78,168,222,0.25)",
                color: isTransparent ? "rgba(78,168,222,0.95)" : "#4ea8de",
                transition: "all 400ms ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = isTransparent
                  ? "rgba(78,168,222,0.25)"
                  : "rgba(78,168,222,0.14)";
                e.currentTarget.style.borderColor = "#4ea8de";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = isTransparent
                  ? "rgba(78,168,222,0.15)"
                  : "rgba(78,168,222,0.08)";
                e.currentTarget.style.borderColor = isTransparent
                  ? "rgba(78,168,222,0.30)"
                  : "rgba(78,168,222,0.25)";
              }}
            >
              Book Your Raid
            </Link>
          </nav>

          {/* Right side — mobile hamburger */}
          <div className="flex items-center gap-2">

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{
                color: isTransparent ? "#ffffff" : "#1a1a1a",
                background: "transparent",
                border: "none",
                cursor: "pointer",
              }}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-overlay"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile overlay */}
      <div
        id="mobile-navigation-overlay"
        className={`lg:hidden fixed inset-0 z-[1040] bg-[#f5f3ee] transition-all duration-500 motion-reduce:transition-none ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <Container size="xl" className="h-full py-7 flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="font-display"
              style={{
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                textDecoration: "none",
                color: "#1a1a1a",
              }}
              onClick={closeMenu}
            >
              V&Iacute;KINGAHEIMAR
            </Link>
            <button
              onClick={closeMenu}
              className="p-2 rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{ color: "#1a1a1a", background: "transparent", border: "none", cursor: "pointer" }}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="mt-12 flex flex-col gap-6">
            {NAV_ITEMS.map((item, index) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`font-display text-4xl leading-tight transition-all duration-500 motion-reduce:transition-none rounded-sm ${
                    mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                  }`}
                  style={{
                    transitionDelay: `${index * 35}ms`,
                    textDecoration: "none",
                    color: active ? "#1a1a1a" : "#7a7672",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile CTA */}
          <Link
            href="/booking"
            onClick={() => {
              trackBookTicketsClick({ source: "header-mobile" });
              closeMenu();
            }}
            className={`mt-8 inline-flex items-center justify-center rounded-md font-text transition-all duration-500 ${
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{
              transitionDelay: `${NAV_ITEMS.length * 35}ms`,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              textDecoration: "none",
              padding: "16px 32px",
              background: "#4ea8de",
              color: "#ffffff",
              border: "none",
            }}
          >
            Book Your Raid
          </Link>

          {/* Mobile secondary CTA — Groups & Events */}
          <Link
            href="/groups/events"
            onClick={closeMenu}
            aria-current={isActive("/groups/events") ? "page" : undefined}
            className={`mt-3 inline-flex items-center justify-center rounded-md font-text transition-all duration-500 ${
              mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{
              transitionDelay: `${(NAV_ITEMS.length + 1) * 35}ms`,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              textDecoration: "none",
              padding: "15px 32px",
              background: "transparent",
              color: "#1a1a1a",
              border: "1px solid rgba(26,26,26,0.25)",
            }}
          >
            Groups &amp; Events
          </Link>

        </Container>
      </div>
    </>
  );
}
