import jasionkaAirport2018_2 from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018-2.png";
import jasionkaAirport2018_3 from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018-3.png";
import jasionkaChurch2017 from "../src/assets/municipality-of-trzebownisko/jasionka/jasionka-church-2017.png";

type Answers = readonly [correct: string, ...alternatives: string[]];

export interface QuizQuestion {
  id: string;
  image: string;
  textPL: string;
  textEN: string;
  altPL: string;
  altEN: string;
  answersPL: Answers;
  answersEN: Answers;
}

const QUESTIONS: readonly QuizQuestion[] = [
  {
    id: "q1",
    image: jasionkaAirport2018_3,
    textPL:
      "Który z wymienionych obiektów został otwarty w Jasionce w 2016 roku?",
    textEN: "Which of the following facilities was opened in Jasionka in 2016?",
    altPL: "Opis",
    altEN: "Description",
    answersPL: [
      "Centrum Wystawienniczo-Kongresowe",
      "Stadion sportowy",
      "Szkolne lotnisko Ośrodka Kształcenia Lotniczego Politechniki Rzeszowskiej",
      "Port lotniczy Rzeszów-Jasionka",
    ],
    answersEN: [
      "Exhibition and Congress Center",
      "Sports Stadium",
      "School Airport of the Aviation Training Center of Rzeszów University of Technology",
      "Rzeszów-Jasionka Airport",
    ],
  },
  {
    id: "q2",
    image: jasionkaAirport2018_2,
    textPL: "Która z postaci historycznych odwiedziła Jasionkę w 1991 roku?",
    textEN: "Which historical figure visited Jasionka in 1991?",
    altPL: "Opis",
    altEN: "Description",
    answersPL: [
      "Papież Jan Paweł II",
      "Prezydent USA, Joe Biden",
      "Św. Jan z Dukli",
      "Andrzej Duda, Prezydent Polski",
    ],
    answersEN: [
      "Pope John Paul II",
      "US President, Joe Biden",
      "Saint John of Dukla",
      "Andrzej Duda, President of Poland",
    ],
  },
  {
    id: "q3",
    image: jasionkaChurch2017,
    textPL:
      "Jakie wydarzenie miało miejsce w kościele w Jasionce 10 czerwca 1997 roku?",
    textEN: "What event took place at the church in Jasionka on June 10, 1997?",
    altPL: "Opis",
    altEN: "Description",
    answersPL: [
      "Ojciec Święty Jan Paweł II poświęcił kamień węgielny dla budującego się kościoła",
      "Pierwsza msza w nowo wybudowanym kościele",
      "Kanonizacja św. Jana z Dukli",
      "Spotkanie z żołnierzami z 82. Dywizji Powietrznodesantowej",
    ],
    answersEN: [
      "Pope John Paul II blessed the cornerstone for the church under construction",
      "The first mass in the newly built church",
      "Canonization of Saint John of Dukla",
      "Meeting with soldiers from the 82nd Airborne Division",
    ],
  },
  {
    id: "q4",
    image: jasionkaAirport2018_2,
    textPL: "Co jest wyjątkowego w porcie lotniczym Rzeszów-Jasionka w Polsce?",
    textEN: "What is unique about the Rzeszów-Jasionka Airport in Poland?",
    altPL: "Opis",
    altEN: "Description",
    answersPL: [
      "Był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa",
      "Jest jedynym portem lotniczym w Polsce z własną szkołą lotniczą",
      "Posiada najdłuższy pas startowy w Polsce",
      "Znajduje się najbliżej granicy z Ukrainą",
    ],
    answersEN: [
      "It was the first in Poland to introduce contactless security gates",
      "It is the only airport in Poland with its own aviation school",
      "It has the longest runway in Poland",
      "It is located closest to the border with Ukraine",
    ],
  },
  {
    id: "q5",
    image: jasionkaAirport2018_2,
    textPL: "Jakie działania podjęła armia amerykańska w Jasionce w 2022 roku?",
    textEN: "What actions did the American army take in Jasionka in 2022?",
    altPL: "Opis",
    altEN: "Description",
    answersPL: [
      "Utworzyła swoją bazę w Centrum Wystawienniczo-Kongresowym",
      "Zorganizowała wspólne ćwiczenia z polskim wojskiem",
      "Przeprowadziła operację ewakuacyjną obywateli amerykańskich",
      "Zbudowała nowy terminal lotniczy",
    ],
    answersEN: [
      "Established its base in the Exhibition and Congress Center",
      "Organized joint exercises with the Polish military",
      "Conducted an evacuation operation of American citizens",
      "Built a new airport terminal",
    ],
  },
];

export default QUESTIONS;
