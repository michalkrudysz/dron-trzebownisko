import type { Localized } from "./language";
import type { Source } from "./source";
import terminal from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018.png";
import airport from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018-2.png";
import panorama from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018-3.png";
import centre from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018-4.png";
import church from "../src/assets/municipality-of-trzebownisko/jasionka/jasionka-church-2017.png";

type Answer = Localized<string>;

export type QuizQuestion = {
  id: string;
  image: string;
  alt: Localized<string>;
  prompt: Localized<string>;
  answers: readonly [
    correct: Answer,
    second: Answer,
    third: Answer,
    fourth: Answer,
  ];
  source: Source;
};

const QUESTIONS: readonly QuizQuestion[] = [
  {
    id: "q1",
    image: panorama,
    alt: {
      PL: "Szklana kopuła i terminal lotniska w Jasionce",
      EN: "A glass dome and the airport terminal in Jasionka",
    },
    prompt: {
      PL: "Który obiekt otwarto w Jasionce w 2016 roku?",
      EN: "Which venue opened in Jasionka in 2016?",
    },
    answers: [
      {
        PL: "Centrum Wystawienniczo-Kongresowe",
        EN: "Exhibition and Congress Centre",
      },
      { PL: "Stadion sportowy", EN: "Sports stadium" },
      {
        PL: "Lotnisko szkolne Politechniki Rzeszowskiej",
        EN: "Rzeszów University of Technology training airfield",
      },
      { PL: "Port lotniczy Rzeszów-Jasionka", EN: "Rzeszów-Jasionka Airport" },
    ],
    source: {
      label: "GospodarkaPodkarpacka.pl",
      url: "https://gospodarkapodkarpacka.pl/news/view/16219/film-z-otwarcia-cwk-centrum-wystawienniczo-kongresowego-w-jasionce",
    },
  },
  {
    id: "q2",
    image: airport,
    alt: {
      PL: "Wieża kontroli lotów i terminal w Jasionce",
      EN: "The control tower and terminal in Jasionka",
    },
    prompt: {
      PL: "Kogo powitano na lotnisku w Jasionce 2 czerwca 1991 roku?",
      EN: "Who was welcomed at Jasionka Airport on 2 June 1991?",
    },
    answers: [
      { PL: "Papieża Jana Pawła II", EN: "Pope John Paul II" },
      { PL: "Joego Bidena", EN: "Joe Biden" },
      { PL: "Świętego Jana z Dukli", EN: "Saint John of Dukla" },
      { PL: "Andrzeja Dudę", EN: "Andrzej Duda" },
    ],
    source: {
      label: "Podkarpacka Historia",
      url: "https://www.podkarpackahistoria.pl/artykul/551%2C2-06-1991-jan-pawel-ii-w-rzeszowie",
    },
  },
  {
    id: "q3",
    image: church,
    alt: {
      PL: "Kościół w Jasionce obok szkoły",
      EN: "The church next to the school in Jasionka",
    },
    prompt: {
      PL: "Co Jan Paweł II poświęcił w Krośnie w 1997 roku dla kościoła w Jasionce?",
      EN: "What did John Paul II bless in Krosno in 1997 for the church in Jasionka?",
    },
    answers: [
      { PL: "Kamień węgielny", EN: "The cornerstone" },
      { PL: "Dzwon", EN: "A bell" },
      { PL: "Ołtarz", EN: "The altar" },
      { PL: "Chrzcielnicę", EN: "The baptismal font" },
    ],
    source: {
      label: "Diecezja Rzeszowska",
      url: "https://diecezja.rzeszow.pl/parafie/jasionka/",
    },
  },
  {
    id: "q4",
    image: terminal,
    alt: {
      PL: "Łukowy dach terminalu pasażerskiego w Jasionce",
      EN: "The curved roof of the passenger terminal in Jasionka",
    },
    prompt: {
      PL: "W którym roku otwarto ten terminal pasażerski w Jasionce?",
      EN: "When did this passenger terminal in Jasionka open?",
    },
    answers: [
      { PL: "2012", EN: "2012" },
      { PL: "2004", EN: "2004" },
      { PL: "2008", EN: "2008" },
      { PL: "2016", EN: "2016" },
    ],
    source: {
      label: "Port Lotniczy Rzeszów-Jasionka",
      url: "https://www.rzeszowairport.pl/pl/lotnisko/aktualnosci/33/lotnisko-w-jasionce-swietuje-5-lecie-terminala-pasazerskiego",
    },
  },
  {
    id: "q5",
    image: centre,
    alt: {
      PL: "Przeszklona hala z kopułą za rondem w Jasionce",
      EN: "A glass-domed building beyond a roundabout in Jasionka",
    },
    prompt: {
      PL: "Gdzie w Jasionce na początku 2022 roku zakwaterowano amerykańskich żołnierzy?",
      EN: "Where in Jasionka were US soldiers housed in early 2022?",
    },
    answers: [
      {
        PL: "W Centrum Wystawienniczo-Kongresowym",
        EN: "At the Exhibition and Congress Centre",
      },
      { PL: "W terminalu pasażerskim", EN: "In the passenger terminal" },
      { PL: "W szkole podstawowej", EN: "At the primary school" },
      { PL: "W wieży kontroli lotów", EN: "In the control tower" },
    ],
    source: {
      label: "Demagog",
      url: "https://demagog.org.pl/analizy_i_raporty/nie-dajmy-sie-dezinformacji-lotnisko-rzeszow-jasionka-jest-nasze/",
    },
  },
];

export default QUESTIONS;
