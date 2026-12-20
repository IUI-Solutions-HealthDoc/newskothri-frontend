"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Lang = "hi" | "en";

interface LangContextType {
  lang: Lang;
  toggleLang: () => void;
  setLang: (next: Lang) => void;
  t: (hi: string, en: string) => string;
}

export const LangContext = createContext<LangContextType>({
  lang: "hi",
  toggleLang: () => {},
  setLang: () => {},
  t: (hi) => hi,
});

const LANG_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function persistLangCookie(next: Lang) {
  if (typeof document === "undefined") return;
  document.cookie = `kn-lang=${next};path=/;max-age=${LANG_COOKIE_MAX_AGE};SameSite=Lax`;
  try {
    localStorage.setItem("kn-lang", next);
  } catch {
    /* ignore */
  }
}

export function LangProvider({
  children,
  initialLang = "hi",
}: {
  children: React.ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    setLangState(initialLang);
  }, [initialLang]);

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      persistLangCookie(next);
      setLangState(next);
      // Each language is its own pre-rendered tree (see src/proxy.ts), so load the page fresh.
      const pathname = typeof window !== "undefined" ? window.location.pathname : "";
      if (pathname.startsWith("/article/")) {
        window.location.assign("/");
      } else {
        window.location.reload();
      }
    },
    [lang]
  );

  const toggleLang = useCallback(() => {
    setLang(lang === "hi" ? "en" : "hi");
  }, [lang, setLang]);

  const t = useCallback((hi: string, en: string) => (lang === "hi" ? hi : en), [lang]);

  const value = useMemo(
    () => ({ lang, toggleLang, setLang, t }),
    [lang, toggleLang, setLang, t]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
