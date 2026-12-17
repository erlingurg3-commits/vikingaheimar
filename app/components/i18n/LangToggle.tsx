"use client";

import { useLang } from "./useLang";

/** Small EN | ÍS switch. Position it with the className prop. */
export default function LangToggle({ className = "" }: { className?: string }) {
  const [lang, setLang] = useLang();

  const btn = (l: "en" | "is", label: string, full: string) => (
    <button
      type="button"
      onClick={() => setLang(l)}
      aria-pressed={lang === l}
      aria-label={full}
      lang={l}
      style={{
        background: "transparent",
        border: 0,
        padding: "8px 10px",
        cursor: "pointer",
        fontFamily: "var(--font-dm-sans, 'DM Sans', sans-serif)",
        fontSize: "11px",
        fontWeight: 400,
        letterSpacing: "0.18em",
        color: lang === l ? "#c9b07a" : "rgba(232,226,217,0.4)",
        transition: "color 0.2s",
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      className={className}
      role="group"
      aria-label="Language / Tungumál"
      style={{
        display: "inline-flex",
        alignItems: "center",
        border: "0.5px solid rgba(201,176,122,0.35)",
        borderRadius: "2px",
        background: "rgba(10,10,10,0.55)",
        backdropFilter: "blur(6px)",
      }}
    >
      {btn("en", "EN", "English")}
      <span aria-hidden="true" style={{ width: "0.5px", height: "12px", background: "rgba(255,255,255,0.15)" }} />
      {btn("is", "ÍS", "Íslenska")}
    </div>
  );
}
