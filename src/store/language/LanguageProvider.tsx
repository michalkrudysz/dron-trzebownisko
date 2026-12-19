import { useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import type { Language } from "../../../data/language";
import { LanguageContext } from "./languageContext";

function initialLanguage(): Language {
  try {
    return localStorage.getItem("language") === "EN" ? "EN" : "PL";
  } catch {
    return "PL";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(initialLanguage);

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
