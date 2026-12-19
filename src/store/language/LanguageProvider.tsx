import { useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import type { Language } from "../../../data/language";
import { LanguageContext } from "./languageContext";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    document.documentElement.lang === "en" ? "EN" : "PL"
  );

  useLayoutEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    try {
      localStorage.setItem("language", language);
    } catch {
      // Keep using the in-memory setting when storage is blocked or full.
    }
  }, [language]);

  const contextValue = useMemo(
    () => ({
      language,
      toggleLanguage() {
        setLanguage((current) => (current === "PL" ? "EN" : "PL"));
      },
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
}
