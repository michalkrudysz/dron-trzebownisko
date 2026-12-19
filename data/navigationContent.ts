import type { Language, Localized } from "./language";

interface NavigationCopy {
  home: string;
  portfolio: string;
  references: string;
  exploreTheMunicipality: string;
  languageSwitch: Language;
}

const NAVIGATION_CONTENT = {
  PL: {
    home: "Strona główna",
    portfolio: "Portfolio",
    references: "Referencje",
    exploreTheMunicipality: "Odkryj gminę",
    languageSwitch: "EN",
  },
  EN: {
    home: "Home",
    portfolio: "Portfolio",
    references: "References",
    exploreTheMunicipality: "Explore the Municipality",
    languageSwitch: "PL",
  },
} satisfies Localized<NavigationCopy>;

export default NAVIGATION_CONTENT;
