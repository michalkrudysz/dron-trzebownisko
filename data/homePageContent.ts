import type { Localized } from "./language";

interface HomeCopy {
  greeting: string;
  description: string;
  buttons: {
    portfolio: string;
    discover: string;
  };
}

const HOME_PAGE_CONTENT = {
  PL: {
    greeting: "Cześć! Nazywam się Michał",
    description:
      "Od 2017 do 2021 roku tworzyłem drontrzebownisko.pl, by z innej perspektywy pokazać piękno naszej Gminy. Zapraszam Cię do wspólnego odkrywania jej zakątków oraz historii mojego projektu.",
    buttons: {
      portfolio: "Portfolio",
      discover: "Odkryj gminę",
    },
  },
  EN: {
    greeting: "Hello! My name is Michał",
    description:
      "From 2017 to 2021, I created drontrzebownisko.pl to show the beauty of our Municipality from a different perspective. I invite you to explore its various places and the history of my project together.",
    buttons: {
      portfolio: "Portfolio",
      discover: "Explore the Municipality",
    },
  },
} satisfies Localized<HomeCopy>;

export default HOME_PAGE_CONTENT;
