import type { Localized } from "./language";

import idaICezary from "../src/assets/portfolio/ida-i-cezary-photo.png";
import idaICezaryVideo from "../src/assets/portfolio/ida-i-cezary.mp4";
import marzenaISzczepanPhoto from "../src/assets/portfolio/marzena-i-szczepan-photo.png";
import marzenaISzczepanVideo from "../src/assets/portfolio/marzena-i-szczepan.mp4";
import waran from "../src/assets/portfolio/waran-photo.png";
import showreel from "../src/assets/portfolio/showreel-photo.png";
import showreelVideo from "../src/assets/portfolio/showreel.mp4";
import waranVideo from "../src/assets/portfolio/waran.mp4";
import ultramaraton from "../src/assets/portfolio/ultramaraton-photo.png";
import ultramaratonVideo from "../src/assets/portfolio/ultramaraton.mp4";
import spot from "../src/assets/portfolio/spot-photo.png";
import spotVideo from "../src/assets/portfolio/spot.mp4";

export type Video = {
  aspectRatio: "16 / 9" | "20 / 9" | "64 / 27";
  poster: string;
  src: string;
  title: Localized<string>;
};
type Production = Video & { description: Localized<string>; year: number };
type EditingCopy = {
  title: string;
  description: string;
  heading: string;
  steps: readonly string[];
  info: string;
};

export const introduction = {
  PL: `Moja pasja do dokumentowania niezapomnianych chwil, zarówno w
        trakcie podróży, jak i w codziennym życiu, zaowocowała stworzeniem
        obszernej kolekcji. Portfolio to także przestrzeń, w której
        prezentuję moje doświadczenie w tworzeniu relacji z wydarzeń,
        filmów korporacyjnych, spotów czy dokumentacji inwestycji. Dzięki
        współpracy z różnymi firmami, szczególnie przy tworzeniu filmów
        ślubnych, zgromadziłem portfolio montaży filmowych, liczące
        dziesiątki zrealizowanych projektów.`,
  EN: `My passion for documenting unforgettable moments, both while traveling and in everyday life, has resulted in the creation of an extensive collection. This portfolio is also a space where I present my experience in creating coverage of events, corporate films, commercials, or investment documentation. Thanks to cooperation with various companies, especially in creating wedding films, I have accumulated a film editing portfolio counting dozens of completed projects.`,
} satisfies Localized<string>;

export const editingCopy = {
  PL: {
    title: `Postprodukcja wideo`,
    description: `W procesie postprodukcji wideo rolę odgrywa nie tylko materiał
        źródłowy, ale także umiejętność opowiedzenia historii w sposób,
        który najlepiej odpowiada intencjom i oczekiwaniom klienta. Dzięki
        pracy przy użyciu programów z pakietu Adobe, moje projekty filmowe,
        szczególnie te dotyczące uroczystości ślubnych, są realizowane z
        dbałością o detale, co pozwala na stworzenie wyjątkowej i
        klimatycznej narracji.`,
    heading: `Kluczowe aspekty mojego podejścia do postprodukcji obejmują:`,
    steps: [
      `Staranny dobór i sekwencjonowanie materiału filmowego, aby
        opowieść płynęła naturalnie i wciągała odbiorcę.`,
      `Regulacja szybkości cięć zgodnie z dynamiką wydarzeń i muzyką, co
        pozwala na budowanie napięcia lub podkreślanie emocjonalnych
        momentów.`,
      `Dobór muzyki i efektów dźwiękowych, które harmonizują z obrazem i
        wzbogacają narrację.`,
      `Kolor korekcja, dostosowując tonację i nastrój obrazu do klimatu
        historii oraz preferencji klienta.`,
      `Przejrzyste struktury folderów, nazwy sekwencji i oznaczenia
        kolorystyczne na osi czasu, ułatwiające zarządzanie projektem i
        współpracę.`,
      `Szczególna uwaga na jakość audio-wizualną, w tym stabilizację
        obrazu, eliminację pustych klatek, płynne przejścia audio oraz
        redukcję szumów.`,
    ],
    info: `Niestety, nie mogę publicznie udostępniać materiałów wykonanych dla
        klientów. Niemniej jednak, chciałbym zaprezentować dwa teledyski,
        które zostały opublikowane na platformie YouTube.`,
  },
  EN: {
    title: `Video post-production`,
    description: `In the video post-production process, not only the source material plays a role but also the ability to tell a story in a way that best meets the intentions and expectations of the client. Thanks to work using Adobe package programs, my film projects, especially those related to wedding ceremonies, are realized with attention to detail, which allows for the creation of a unique and atmospheric narrative.`,
    heading: `Key aspects of my approach to post-production include:`,
    steps: [
      `Careful selection and sequencing of film material so that the story flows naturally and engages the viewer.`,
      `Adjusting the speed of cuts in accordance with the dynamics of the events and music, which allows for building tension or emphasizing emotional moments.`,
      `Selection of music and sound effects that harmonize with the image and enrich the narration.`,
      `Color correction, adjusting the tone and mood of the image to match the atmosphere of the story and the client's preferences.`,
      `Clear folder structures, sequence names, and color coding on the timeline, facilitating project management and collaboration.`,
      `Special attention to audio-visual quality, including image stabilization, elimination of blank frames, smooth audio transitions, and noise reduction.`,
    ],
    info: `Unfortunately, I cannot publicly share materials created for clients. However, I would like to present two music videos that have been published on the YouTube platform.`,
  },
} satisfies Localized<EditingCopy>;

export const editingClips = [
  {
    poster: idaICezary,
    src: idaICezaryVideo,
    aspectRatio: "20 / 9",
    title: { PL: "Ida i Cezary", EN: "Ida and Cezary" },
  },
  {
    poster: marzenaISzczepanPhoto,
    src: marzenaISzczepanVideo,
    aspectRatio: "64 / 27",
    title: { PL: "Marzena i Szczepan", EN: "Marzena and Szczepan" },
  },
] satisfies readonly [Video, Video];

export const productionTitle = {
  PL: `Własne produkcje`,
  EN: `In-house productions`,
} satisfies Localized<string>;

export const productions: readonly Production[] = [
  {
    poster: waran,
    src: waranVideo,
    aspectRatio: "16 / 9",
    title: { PL: `Film korporacyjny`, EN: `Corporate film` },
    description: {
      PL: `Film korporacyjny WARAN to profesjonalna produkcja wizualna stworzona na zamówienie firmy zajmującej się rozwiązaniami technologicznymi. Materiał w dynamiczny sposób prezentuje działalność, wartości i osiągnięcia przedsiębiorstwa, podkreślając innowacyjność i profesjonalizm marki. Zastosowano nowoczesne techniki montażu i efekty wizualne, które wzmacniają przekaz i budują wizerunek firmy jako lidera w swojej branży.`,
      EN: `The WARAN corporate film is a professional visual production created for a technology solutions company. The material dynamically presents the activities, values, and achievements of the enterprise, emphasizing the brand's innovation and professionalism. Modern editing techniques and visual effects were applied to strengthen the message and build the company's image as a leader in its industry.`,
    },
    year: 2019,
  },
  {
    poster: showreel,
    src: showreelVideo,
    aspectRatio: "16 / 9",
    title: { PL: `Showreel`, EN: `Showreel` },
    description: {
      PL: `Showreel to dynamiczna kompilacja najlepszych ujęć z moich produkcji filmowych i fotograficznych. Materiał przedstawia różnorodność tematyczną i techniczną realizowanych projektów - od zapierających dech w piersiach krajobrazów, przez ujęcia z drona, po profesjonalne produkcje komercyjne. Showreel demonstruje umiejętności techniczne, kreatywne podejście do kompozycji obrazu oraz wyczucie estetyczne.`,
      EN: `This showreel is a dynamic compilation of the best shots from my film and photography productions. The material demonstrates the thematic and technical diversity of realized projects - from breathtaking landscapes, through drone shots, to professional commercial productions. The showreel demonstrates technical skills, creative approach to image composition, and aesthetic sense.`,
    },
    year: 2019,
  },
  {
    poster: ultramaraton,
    src: ultramaratonVideo,
    aspectRatio: "16 / 9",
    title: { PL: `Ultramaraton`, EN: `Ultramarathon` },
    description: {
      PL: `Film dokumentujący niezwykłe zmagania biegaczy podczas ekstremalnego ultramaratonu górskiego. Produkcja w wyjątkowy sposób ukazuje nie tylko piękne krajobrazy tras biegowych, ale przede wszystkim emocje, determinację i siłę charakteru uczestników. Dynamiczny montaż, inspirująca muzyka i unikalne ujęcia z drona tworzą poruszający obraz ludzkiej wytrwałości w konfrontacji z własnymi ograniczeniami.`,
      EN: `A film documenting the extraordinary struggles of runners during an extreme mountain ultramarathon. The production uniquely showcases not only the beautiful landscapes of running routes but, above all, the emotions, determination, and strength of character of the participants. Dynamic editing, inspiring music, and unique drone shots create a moving image of human perseverance in confrontation with their own limitations.`,
    },
    year: 2021,
  },
  {
    poster: spot,
    src: spotVideo,
    aspectRatio: "16 / 9",
    title: { PL: `Spot reklamowy`, EN: `Commercial spot` },
    description: {
      PL: `Krótki, dynamiczny spot reklamowy stworzony dla lokalnej firmy. Produkcja łączy efektowne ujęcia produktów, profesjonalną narrację i przemyślany montaż, tworząc angażujący przekaz reklamowy. Zastosowanie nowoczesnych technik filmowych, w tym ujęć z drona i zaawansowanej korekcji kolorów, pozwoliło uzyskać materiał o wysokiej jakości wizualnej, skutecznie przyciągający uwagę potencjalnych klientów.`,
      EN: `A short, dynamic commercial spot created for a local company. The production combines impressive product shots, professional narration, and thoughtful editing, creating an engaging advertising message. The use of modern filming techniques, including drone shots and advanced color correction, resulted in a high-quality visual material that effectively attracts the attention of potential customers.`,
    },
    year: 2021,
  },
];
