"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { Lang } from "@/lib/venue";

/**
 * Site language preference (EN / ÍS), remembered per browser.
 * SSR always renders English; the stored choice applies after hydration.
 * Every component using this hook stays in sync via a window event.
 */
const KEY = "vh-lang";
const EVENT = "vh-lang-change";

function read(): Lang {
  try {
    return localStorage.getItem(KEY) === "is" ? "is" : "en";
  } catch {
    return "en";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useLang(): [Lang, (l: Lang) => void] {
  const lang = useSyncExternalStore(subscribe, read, () => "en" as Lang);
  const setLang = useCallback((l: Lang) => {
    try {
      localStorage.setItem(KEY, l);
    } catch {
      /* private mode — choice just won't persist */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [lang, setLang];
}
