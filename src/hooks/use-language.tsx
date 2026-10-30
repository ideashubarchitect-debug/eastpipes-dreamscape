import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "en" | "ar";

const STORAGE_KEY = "ep-lang";

function apply(lang: Lang) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

type LanguageContextValue = {
  lang: Lang;
  toggle: () => void;
  setLang: (lang: Lang) => void;
  /** The label shows the language you would switch TO. */
  switchLabel: string;
  /** Pick the string for the active language: `t("Home", "الرئيسية")`. */
  t: (en: string, ar: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Site-wide language state. One provider (in __root.tsx) so every component
 * sees the same language — previously each `useLanguage()` call kept its own
 * state, so only the Header knew about the switch.
 *
 * Persists the choice and sets the document `lang`/`dir` (Arabic => RTL).
 * SSR always renders English; the saved choice is applied after hydration.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) === "ar" ? "ar" : "en";
    setLangState(saved);
    apply(saved);
  }, []);

  const setLang = useCallback((next: Lang) => {
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
    setLangState(next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggle: () => setLang(lang === "en" ? "ar" : "en"),
      switchLabel: lang === "en" ? "العربية" : "English",
      t: (en, ar) => (lang === "ar" ? ar : en),
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
