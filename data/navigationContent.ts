import type { Language, Localized } from "./language";

type NavigationCopy = {
  home: string;
  portfolio: string;
  references: string;
  discover: string;
  languageSwitch: Language;
};

const NAVIGATION_CONTENT = {
  PL: {
    home: "Strona główna",
    portfolio: "Portfolio",
    references: "Referencje",
    discover: "Odkryj gminę",
    languageSwitch: "EN",
  },
  EN: {
    home: "Home",
    portfolio: "Portfolio",
    references: "References",
    discover: "Explore the Municipality",
    languageSwitch: "PL",
  },
} satisfies Localized<NavigationCopy>;

export default NAVIGATION_CONTENT;
