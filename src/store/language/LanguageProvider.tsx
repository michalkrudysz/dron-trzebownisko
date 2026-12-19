import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { Language } from "../../../data/language";
import { LanguageContext } from "./languageContext";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    localStorage.getItem("language") === "EN" ? "EN" : "PL"
  );

  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
    localStorage.setItem("language", language);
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
