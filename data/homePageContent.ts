import type { Localized } from "./language";

type HomeCopy = {
  greeting: string;
  introduction: string;
  description: string;
  buttons: {
    portfolio: string;
    discover: string;
    pauseText: string;
    resumeText: string;
    pause: string;
    resume: string;
  };
};

const HOME_PAGE_CONTENT = {
  PL: {
    greeting: "Cześć!",
    introduction: "Nazywam się Michał",
    description:
      "Od 2017 do 2021 roku tworzyłem drontrzebownisko.pl, by z innej perspektywy pokazać piękno naszej Gminy. Zapraszam Cię do wspólnego odkrywania jej zakątków oraz historii mojego projektu.",
    buttons: {
      portfolio: "Portfolio",
      discover: "Odkryj gminę",
      pauseText: "Pauza",
      resumeText: "Wznów",
      pause: "Pauza w przewijaniu referencji",
      resume: "Wznów zmianę referencji",
    },
  },
  EN: {
    greeting: "Hello!",
    introduction: "My name is Michał",
    description:
      "From 2017 to 2021, I created drontrzebownisko.pl to show the beauty of our Municipality from a different perspective. I invite you to explore its various places and the history of my project together.",
    buttons: {
      portfolio: "Portfolio",
      discover: "Explore the Municipality",
      pauseText: "Pause",
      resumeText: "Resume",
      pause: "Pause rotating references",
      resume: "Resume rotating references",
    },
  },
} satisfies Localized<HomeCopy>;

export default HOME_PAGE_CONTENT;
