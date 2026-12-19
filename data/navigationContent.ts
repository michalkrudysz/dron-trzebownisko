import type { paths } from "../src/paths";
import type { Language, Localized } from "./language";

type Section = Exclude<keyof typeof paths, "quizReset">;
type NavigationCopy = Record<Section, string> & {
  descriptions: Record<Section, string>;
  languageSwitch: Language;
};

const NAVIGATION_CONTENT = {
  PL: {
    home: "Strona główna",
    portfolio: "Portfolio",
    references: "Referencje",
    discover: "Odkryj gminę",
    quiz: "Quiz o Jasionce",
    descriptions: {
      home: "Zdjęcia i filmy Michała Krudysza z lat 2017–2021. Odkryj gminę Trzebownisko z lotu ptaka.",
      portfolio:
        "Obejrzyj zdjęcia z drona i filmy Michała Krudysza. Zobacz, jak powstawały materiały na etapie montażu.",
      references:
        "Przeczytaj opinie o współpracy z Michałem Krudyszem i zobacz oryginalne dokumenty referencyjne.",
      discover:
        "Poznaj dziewięć miejscowości gminy Trzebownisko na zdjęciach z drona i sprawdź swoją wiedzę o Jasionce.",
      quiz: "Odpowiedz na pięć pytań o Jasionce. Po zakończeniu quizu sprawdź odpowiedzi i źródła.",
    },
    languageSwitch: "EN",
  },
  EN: {
    home: "Home",
    portfolio: "Portfolio",
    references: "References",
    discover: "Explore the Municipality",
    quiz: "Jasionka quiz",
    descriptions: {
      home: "Explore the municipality of Trzebownisko from above in photographs and films by Michał Krudysz from 2017 to 2021.",
      portfolio:
        "Browse aerial photographs and films by Michał Krudysz and see how he edited the footage.",
      references:
        "Read about working with Michał Krudysz and view the original letters of reference.",
      discover:
        "Explore nine villages in the municipality of Trzebownisko through aerial photographs and take a quiz about Jasionka.",
      quiz: "Answer five questions about Jasionka, then check the answers and their sources.",
    },
    languageSwitch: "PL",
  },
} satisfies Localized<NavigationCopy>;

export default NAVIGATION_CONTENT;
