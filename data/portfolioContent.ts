import type { Localized } from "./language";
import type { PortfolioPhoto } from "./photos";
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
import cyprus2019_2 from "../src/assets/portfolio/cyprus-2019-2.png";
import cyprus2019_3 from "../src/assets/portfolio/cyprus-2019-3.png";
import cyprus2019_4 from "../src/assets/portfolio/cyprus-2019-4.png";

import balticSea2018 from "../src/assets/portfolio/baltic-sea-2018.png";
import balticSea20182 from "../src/assets/portfolio/baltic-sea-2018-2.png";
import balticSea20183 from "../src/assets/portfolio/baltic-sea-2018-3.png";
import balticSea2021 from "../src/assets/portfolio/baltic-sea-2021.png";
import balticSea20212 from "../src/assets/portfolio/baltic-sea-2021-2.png";
import balticSea20213 from "../src/assets/portfolio/baltic-sea-2021-3.png";
import bulgaria2017 from "../src/assets/portfolio/bulgaria-2017.png";
import bulgaria20172 from "../src/assets/portfolio/bulgaria-2017-2.png";
import bulgaria20173 from "../src/assets/portfolio/bulgaria-2017-3.png";
import bulgaria20174 from "../src/assets/portfolio/bulgaria-2017-4.png";

import church2019 from "../src/assets/portfolio/church-2019.png";
import glogowMlp from "../src/assets/portfolio/glogow-mlp.png";
import corinthCanal2017 from "../src/assets/portfolio/corinth-canal-2017.png";
import greece2017 from "../src/assets/portfolio/greece-2017.png";
import greece20172 from "../src/assets/portfolio/greece-2017-2.png";
import greece2018 from "../src/assets/portfolio/greece-2018.png";
import greece20182 from "../src/assets/portfolio/greece-2018-2.png";
import greece20183 from "../src/assets/portfolio/greece-2018-3.png";
import greece20184 from "../src/assets/portfolio/greece-2018-4.png";
import greece20185 from "../src/assets/portfolio/greece-2018-5.png";
import greece20186 from "../src/assets/portfolio/greece-2018-6.png";
import castle2017 from "../src/assets/portfolio/castle-2017.png";
import castle20172 from "../src/assets/portfolio/castle-2017-2.png";
import castle20173 from "../src/assets/portfolio/castle-2017-3.png";
import colorfulBridge2017 from "../src/assets/portfolio/colorful-bridge-2017.png";
import gdynia2017 from "../src/assets/portfolio/gdynia-2017.png";
import roundFootbridge2017 from "../src/assets/portfolio/round-footbridge-2017.png";
import roundFootbridge20182 from "../src/assets/portfolio/round-footbridge-2017-2.png";
import roundFootbridge20183 from "../src/assets/portfolio/round-footbridge-2018-3.png";
import roundFootbridge20184 from "../src/assets/portfolio/round-footbridge-2018-4.png";
import roundFootbridge2018 from "../src/assets/portfolio/round-footbridge-2018.png";
import spain2019 from "../src/assets/portfolio/spain-2019.png";
import spain20192 from "../src/assets/portfolio/spain-2019-2.png";
import svetiStefan2018 from "../src/assets/portfolio/sveti-stefan-2018.png";
import svetiStefan20182 from "../src/assets/portfolio/sveti-stefan-2018-2.png";
import tadeuszMazowieckiBridge2017 from "../src/assets/portfolio/tadeusz-mazowiecki-bridge-2017.png";
import tadeuszMazowieckiBridge20172 from "../src/assets/portfolio/tadeusz-mazowiecki-bridge-2017-2.png";
import tadeuszMazowieckiBridge2018 from "../src/assets/portfolio/tadeusz-mazowiecki-bridge-2018.png";
import mountains2018 from "../src/assets/portfolio/mountains-2018.png";
import przemyska2017 from "../src/assets/portfolio/przemyska-2017.png";
import przemyska20172 from "../src/assets/portfolio/przemyska-2017-2.png";
import sanIntoTheWisla2019 from "../src/assets/portfolio/san-into-the-wisla-2019.png";
import wislokIntoTheSan2019 from "../src/assets/portfolio/wislok-into-the-san-2019.png";
import wislokIntoTheSan20192 from "../src/assets/portfolio/wislok-into-the-san-2019-2.png";
import wislokIntoTheSan20193 from "../src/assets/portfolio/wislok-into-the-san-2019-3.png";
import zakrowek2019 from "../src/assets/portfolio/zakrzowek-2019.png";
import zakrowek20192 from "../src/assets/portfolio/zakrzowek-2019-2.png";

export interface Gallery {
  name: "Category";
  materials: readonly PortfolioPhoto[];
}

type EditingClip = {
  src: string;
  videoSrc?: string;
} & ({ alt: string; title?: never } | { title: string; alt?: never });

interface EditingCopy {
  title: string;
  content: string;
  h2: string;
  liFirst: string;
  liSecond: string;
  liThird: string;
  liFourth: string;
  liFifth: string;
  liSixth: string;
  info: string;
  video: readonly [EditingClip, EditingClip];
}

export interface Production {
  titleBox: string;
  textBox: string;
  text: string;
  alt: string;
  src: string;
  videoSrc: string;
}

export type EditingSection = { name: "FilmEditing" } & Localized<EditingCopy>;
export type ProductionsSection = { name: "FilmProductions" } & Localized<{
  title: string;
  materials: readonly Production[];
}>;

type Portfolio = readonly [
  intro: { name: "Portfolio" } & Localized<{ content: string }>,
  gallery: Gallery,
  editing: EditingSection,
  productions: ProductionsSection,
];

const PORTFOLIO_CONTENT: Portfolio = [
  {
    name: "Portfolio",
    PL: {
      content: `Moja pasja do dokumentowania niezapomnianych chwil, zarówno w
        trakcie podróży, jak i w codziennym życiu, zaowocowała stworzeniem
        obszernej kolekcji. Portfolio to także przestrzeń, w której
        prezentuję moje doświadczenie w tworzeniu relacji z wydarzeń,
        filmów korporacyjnych, spotów czy dokumentacji inwestycji. Dzięki
        współpracy z różnymi firmami, szczególnie przy tworzeniu filmów
        ślubnych, zgromadziłem portfolio montaży filmowych, liczące
        dziesiątki zrealizowanych projektów.`,
    },
    EN: {
      content: `My passion for documenting unforgettable moments, both while traveling and in everyday life, has resulted in the creation of an extensive collection. This portfolio is also a space where I present my experience in creating coverage of events, corporate films, commercials, or investment documentation. Thanks to cooperation with various companies, especially in creating wedding films, I have accumulated a film editing portfolio counting dozens of completed projects.`,
    },
  },
  {
    name: "Category",
    materials: [
      {
        imgUrl: cyprus2019_2,
        altPL: "Wybrzeże zatoki Coral Bay, Cypr",
        altEN: "Coral Bay coastline, Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Spektakularne ujęcie klifów i turkusowej wody w jednej z najpopularniejszych zatoczek Cypru",
        curiosityEN: "Spectacular view of cliffs and turquoise water in one of Cyprus's most popular bays",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: cyprus2019_3,
        altPL: "Wrak statku MV Demetrios II przy Paphos, Cypr",
        altEN: "MV Demetrios II Shipwreck near Paphos, Cyprus",
        curiosityPL: "Ten statek towarowy osiadł na cypryjskim wybrzeżu w 1998 roku podczas silnego sztormu",
        curiosityEN: "This cargo ship ran aground on the Cypriot coast in 1998 during a severe storm",
        dateOfPhoto: 2019,
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: cyprus2019_4,
        altPL: "Panorama MV Demetrios II z lotu ptaka",
        altEN: "Aerial panorama of MV Demetrios II",
        curiosityPL: "Widok z drona pokazujący wrak na tle krystalicznie czystej, błękitnej wody Morza Śródziemnego",
        curiosityEN: "Drone view showing the wreck against the crystal clear, blue waters of the Mediterranean Sea",
        dateOfPhoto: 2019,
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: balticSea2018,
        altPL: "Wybrzeże Morza Bałtyckiego, Polska",
        altEN: "Baltic Sea coastline, Poland",
        dateOfPhoto: 2018,
        curiosityPL: "Spektakularne ujęcie polskiego wybrzeża Bałtyku podczas złotej godziny",
        curiosityEN: "Spectacular shot of the Polish Baltic coast during golden hour",
        sources: [],
      },
      {
        imgUrl: balticSea20182,
        altPL: "Plaża na polskim wybrzeżu Bałtyku",
        altEN: "Beach on the Polish Baltic coast",
        dateOfPhoto: 2018,
        curiosityPL: "Piaszczyste plaże polskiego wybrzeża uchwycone z perspektywy drona",
        curiosityEN: "Sandy beaches of the Polish coast captured from a drone perspective",
        sources: [],
      },
      {
        imgUrl: balticSea20183,
        altPL: "Falochrony na Bałtyku",
        altEN: "Breakwaters on the Baltic Sea",
        dateOfPhoto: 2018,
        curiosityPL: "Charakterystyczne drewniane falochrony chroniące polskie wybrzeże przed erozją",
        curiosityEN: "Characteristic wooden breakwaters protecting the Polish coast from erosion",
        sources: [],
      },
      {
        imgUrl: balticSea2021,
        altPL: "Zachód słońca nad Bałtykiem",
        altEN: "Sunset over the Baltic Sea",
        dateOfPhoto: 2021,
        curiosityPL: "Magiczne kolory zachodzącego słońca nad spokojnymi wodami Bałtyku",
        curiosityEN: "Magical colors of the setting sun over the calm waters of the Baltic Sea",
        sources: [],
      },
      {
        imgUrl: balticSea20212,
        altPL: "Molo w Sopocie z lotu ptaka",
        altEN: "Aerial view of Sopot Pier",
        dateOfPhoto: 2021,
        curiosityPL: "Najdłuższe drewniane molo w Europie (511,5 m) sfotografowane z drona",
        curiosityEN: "The longest wooden pier in Europe (511.5 m) photographed from a drone",
        sources: [],
      },
      {
        imgUrl: balticSea20213,
        altPL: "Falochron portowy w Gdyni",
        altEN: "Gdynia harbor breakwater",
        dateOfPhoto: 2021,
        curiosityPL: "Charakterystyczny falochron w porcie gdyńskim uchwycony podczas spokojnego dnia",
        curiosityEN: "Characteristic breakwater in Gdynia harbor captured during a calm day",
        sources: [],
      },
      {
        imgUrl: bulgaria2017,
        altPL: "Wybrzeże Morza Czarnego, Bułgaria",
        altEN: "Black Sea coast, Bulgaria",
        dateOfPhoto: 2017,
        curiosityPL: "Malownicze wybrzeże Bułgarii z charakterystycznymi formacjami skalnymi",
        curiosityEN: "Picturesque Bulgarian coastline with characteristic rock formations",
        sources: [],
      },
      {
        imgUrl: bulgaria20172,
        altPL: "Plaża w Złotych Piaskach, Bułgaria",
        altEN: "Golden Sands Beach, Bulgaria",
        dateOfPhoto: 2017,
        curiosityPL: "Jeden z najpopularniejszych kurortów bułgarskich, znany ze złocistego piasku i czystej wody",
        curiosityEN: "One of Bulgaria's most popular resorts, known for its golden sand and clear water",
        sources: [],
      },
      {
        imgUrl: bulgaria20173,
        altPL: "Zatoka w Nessebarze, Bułgaria",
        altEN: "Bay in Nessebar, Bulgaria",
        dateOfPhoto: 2017,
        curiosityPL: "Historyczne miasto Nessebar położone na malowniczym półwyspie, wpisane na listę UNESCO",
        curiosityEN: "Historic town of Nessebar located on a picturesque peninsula, listed as UNESCO World Heritage",
        sources: [],
      },
      {
        imgUrl: bulgaria20174,
        altPL: "Panorama wybrzeża w Sozopolu, Bułgaria",
        altEN: "Coastal panorama of Sozopol, Bulgaria",
        dateOfPhoto: 2017,
        curiosityPL: "Jedno z najstarszych miast na bułgarskim wybrzeżu z piękną starówką i widokiem na morze",
        curiosityEN: "One of the oldest towns on the Bulgarian coast with a beautiful old town and sea view",
        sources: [],
      },
      {
        imgUrl: church2019,
        altPL: "Kościół w karpackiej dolinie",
        altEN: "Church in a Carpathian valley",
        dateOfPhoto: 2019,
        curiosityPL: "Tradycyjny polski kościół drewniany w otoczeniu spektakularnego górskiego krajobrazu",
        curiosityEN: "Traditional Polish wooden church surrounded by spectacular mountain landscape",
        sources: [],
      },
      {
        imgUrl: glogowMlp,
        altPL: "Park logistyczny w Głogowie Małopolskim",
        altEN: "Logistics park in Głogów Małopolski",
        dateOfPhoto: 2021,
        curiosityPL: "Nowoczesny park logistyczny i przemysłowy uchwycony z lotu ptaka",
        curiosityEN: "Modern logistics and industrial park captured from a bird's eye view",
        sources: [],
      },
      {
        imgUrl: corinthCanal2017,
        altPL: "Kanał Koryncki, Grecja",
        altEN: "Corinth Canal, Greece",
        dateOfPhoto: 2017,
        curiosityPL: "Imponujący Kanał Koryncki o długości 6,4 km i szerokości zaledwie 21 metrów",
        curiosityEN: "The impressive Corinth Canal, 6.4 km long and only 21 meters wide",
        sources: [],
      },
      {
        imgUrl: greece2017,
        altPL: "Zatoka w rejonie Peloponezu, Grecja",
        altEN: "Bay in the Peloponnese region, Greece",
        dateOfPhoto: 2017,
        curiosityPL: "Malownicza grecka zatoka z krystalicznie czystą wodą w odcieniach turkusu",
        curiosityEN: "Picturesque Greek bay with crystal clear water in shades of turquoise",
        sources: [],
      },
      {
        imgUrl: greece20172,
        altPL: "Wybrzeże Zatoki Korynckiej, Grecja",
        altEN: "Coast of the Corinthian Gulf, Greece",
        dateOfPhoto: 2017,
        curiosityPL: "Malownicze wybrzeże Grecji z zielonymi wzgórzami schodzącymi do lazurowego morza",
        curiosityEN: "Picturesque Greek coastline with green hills descending to the azure sea",
        sources: [],
      },
      {
        imgUrl: greece2018,
        altPL: "Zatoka na Zakynthos, Grecja",
        altEN: "Bay on Zakynthos, Greece",
        dateOfPhoto: 2018,
        curiosityPL: "Spektakularny widok na zatokę Navagio na Zakynthos z jej słynną plażą i wrakiem statku",
        curiosityEN: "Spectacular view of Navagio Bay on Zakynthos with its famous beach and shipwreck",
        sources: [],
      },
      {
        imgUrl: greece20182,
        altPL: "Plaża Porto Katsiki, Lefkada, Grecja",
        altEN: "Porto Katsiki Beach, Lefkada, Greece",
        dateOfPhoto: 2018,
        curiosityPL: "Jedna z najpiękniejszych plaż Grecji z stromymi białymi klifami i turkusową wodą",
        curiosityEN: "One of Greece's most beautiful beaches with steep white cliffs and turquoise water",
        sources: [],
      },
      {
        imgUrl: greece20183,
        altPL: "Wybrzeże Kefalinii, Grecja",
        altEN: "Coastline of Kefalonia, Greece",
        dateOfPhoto: 2018,
        curiosityPL: "Malownicze wybrzeże Kefalinii z charakterystycznymi skalistymi formacjami",
        curiosityEN: "Picturesque coastline of Kefalonia with characteristic rocky formations",
        sources: [],
      },
      {
        imgUrl: greece20184,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: greece20185,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: greece20186,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: castle2017,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: castle20172,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: castle20173,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: colorfulBridge2017,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: gdynia2017,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: roundFootbridge2017,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: roundFootbridge20182,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: roundFootbridge20183,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: roundFootbridge20184,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: roundFootbridge2018,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: spain2019,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: spain20192,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: svetiStefan2018,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: svetiStefan20182,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: tadeuszMazowieckiBridge2017,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: tadeuszMazowieckiBridge20172,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: tadeuszMazowieckiBridge2018,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: mountains2018,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: przemyska2017,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: przemyska20172,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: sanIntoTheWisla2019,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: wislokIntoTheSan2019,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: wislokIntoTheSan20192,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: wislokIntoTheSan20193,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: zakrowek2019,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
      {
        imgUrl: zakrowek20192,
        altPL: "Wyspa Yeronissos Cypr",
        altEN: "Yeronissos Island Cyprus",
        dateOfPhoto: 2019,
        curiosityPL: "Andrzej był tutaj",
        curiosityEN: "Andrzej was here",
        sources: [
          {
            url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
            nameSource: "Cyprus Island",
          },
        ],
      },
    ],
  },
  {
    name: "FilmEditing",
    PL: {
      title: `Postprodukcja wideo`,
      content: `W procesie posprodukcji wideo rolę odgrywa nie tylko materiał
        źródłowy, ale także umiejętność opowiedzenia historii w sposób,
        który najlepiej odpowiada intencjom i oczekiwaniom klienta. Dzięki
        pracy przy użyciu programów z pakietu Adobe, moje projekty filmowe,
        szczególnie te dotyczące uroczystości ślubnych, są realizowane z
        dbałością o detale, co pozwala na stworzenie wyjątkowej i
        klimatycznej narracji.`,
      h2: `Kluczowe aspekty mojego podejścia do postprodukcji obejmują:`,
      liFirst: `Staranny dobór i sekwencjonowanie materiału filmowego, aby
        opowieść płynęła naturalnie i wciągała odbiorcę.`,
      liSecond: `Regulacja szybkości cięć zgodnie z dynamiką wydarzeń i muzyką, co
        pozwala na budowanie napięcia lub podkreślanie emocjonalnych
        momentów.`,
      liThird: `Dobór muzyki i efektów dźwiękowych, które harmonizują z obrazem i
        wzbogacają narrację.`,
      liFourth: `Kolor korekcja, dostosowując tonację i nastrój obrazu do klimatu
        historii oraz preferencji klienta.`,
      liFifth: `Przejrzyste struktury folderów, nazwy sekwencji i oznaczenia
        kolorystyczne na osi czasu, ułatwiające zarządzanie projektem i
        współpracę.`,
      liSixth: `Szczególna uwaga na jakość audio-wizualną, w tym stabilizację
        obrazu, eliminację pustych klatek, płynne przejścia audio oraz
        redukcję szumów.`,
      info: `Niestety, nie mogę publicznie udostępniać materiałów wykonanych dla
        klientów. Niemniej jednak, chciałbym zaprezentować dwa teledyski,
        które zostały opublikowane na platformie YouTube.`,
      video: [
        {
          alt: `Ida i Cezary`,
          src: idaICezary,
          videoSrc: idaICezaryVideo,
        },
        {
          title: `Marzena i Szczepan`,
          src: marzenaISzczepanPhoto,
          videoSrc: marzenaISzczepanVideo,
        },
      ],
    },
    EN: {
      title: `Video post-production`,
      content: `In the video post-production process, not only the source material plays a role but also the ability to tell a story in a way that best meets the intentions and expectations of the client. Thanks to work using Adobe package programs, my film projects, especially those related to wedding ceremonies, are realized with attention to detail, which allows for the creation of a unique and atmospheric narrative.`,
      h2: `Key aspects of my approach to post-production include:`,
      liFirst: `Careful selection and sequencing of film material so that the story flows naturally and engages the viewer.`,
      liSecond: `Adjusting the speed of cuts in accordance with the dynamics of the events and music, which allows for building tension or emphasizing emotional moments.`,
      liThird: `Selection of music and sound effects that harmonize with the image and enrich the narration.`,
      liFourth: `Color correction, adjusting the tone and mood of the image to match the atmosphere of the story and the client's preferences.`,
      liFifth: `Clear folder structures, sequence names, and color coding on the timeline, facilitating project management and collaboration.`,
      liSixth: `Special attention to audio-visual quality, including image stabilization, elimination of blank frames, smooth audio transitions, and noise reduction.`,
      info: `Unfortunately, I cannot publicly share materials created for clients. However, I would like to present two music videos that have been published on the YouTube platform.`,
      video: [
        {
          alt: `Ida i Cezary`,
          src: idaICezary,
        },
        {
          alt: `Marzena i Szczepan`,
          src: marzenaISzczepanPhoto,
        },
      ],
    },
  },
  {
    name: "FilmProductions",
    PL: {
      title: `Własne produkcje`,
      materials: [
        {
          titleBox: `Film korporacyjny`,
          textBox: `Film korporacyjny WARAN to profesjonalna produkcja wizualna stworzona na zamówienie firmy zajmującej się rozwiązaniami technologicznymi. Materiał w dynamiczny sposób prezentuje działalność, wartości i osiągnięcia przedsiębiorstwa, podkreślając innowacyjność i profesjonalizm marki. Zastosowano nowoczesne techniki montażu i efekty wizualne, które wzmacniają przekaz i budują wizerunek firmy jako lidera w swojej branży.`,
          text: `Rok produkcji: 2019`,
          alt: `Film korporacyjny`,
          src: waran,
          videoSrc: waranVideo,
        },
        {
          titleBox: `Showreel`,
          textBox: `Showreel to dynamiczna kompilacja najlepszych ujęć z moich produkcji filmowych i fotograficznych. Materiał przedstawia różnorodność tematyczną i techniczną realizowanych projektów - od zapierających dech w piersiach krajobrazów, przez ujęcia z drona, po profesjonalne produkcje komercyjne. Showreel demonstruje umiejętności techniczne, kreatywne podejście do kompozycji obrazu oraz wyczucie estetyczne.`,
          text: `Rok produkcji: 2019`,
          alt: `Showreel`,
          src: showreel,
          videoSrc: showreelVideo,
        },
        {
          titleBox: `Ultramaraton`,
          textBox: `Film dokumentujący niezwykłe zmagania biegaczy podczas ekstremalnego ultramaratonu górskiego. Produkcja w wyjątkowy sposób ukazuje nie tylko piękne krajobrazy tras biegowych, ale przede wszystkim emocje, determinację i siłę charakteru uczestników. Dynamiczny montaż, inspirująca muzyka i unikalne ujęcia z drona tworzą poruszający obraz ludzkiej wytrwałości w konfrontacji z własnymi ograniczeniami.`,
          text: `Rok produkcji: 2021`,
          alt: `Ultramaraton`,
          src: ultramaraton,
          videoSrc: ultramaratonVideo,
        },
        {
          titleBox: `Spot reklamowy`,
          textBox: `Krótki, dynamiczny spot reklamowy stworzony dla lokalnej firmy. Produkcja łączy efektowne ujęcia produktów, profesjonalną narrację i przemyślany montaż, tworząc angażujący przekaz reklamowy. Zastosowanie nowoczesnych technik filmowych, w tym ujęć z drona i zaawansowanej korekcji kolorów, pozwoliło uzyskać materiał o wysokiej jakości wizualnej, skutecznie przyciągający uwagę potencjalnych klientów.`,
          text: `Rok produkcji: 2021`,
          alt: `Spot reklamowy`,
          src: spot,
          videoSrc: spotVideo,
        },
      ],
    },
    EN: {
      title: `In-house productions`,
      materials: [
        {
          titleBox: `Corporate film`,
          textBox: `The WARAN corporate film is a professional visual production created for a technology solutions company. The material dynamically presents the activities, values, and achievements of the enterprise, emphasizing the brand's innovation and professionalism. Modern editing techniques and visual effects were applied to strengthen the message and build the company's image as a leader in its industry.`,
          text: `Year of production: 2019`,
          alt: `Corporate film`,
          src: waran,
          videoSrc: waranVideo,
        },
        {
          titleBox: `Showreel`,
          textBox: `This showreel is a dynamic compilation of the best shots from my film and photography productions. The material demonstrates the thematic and technical diversity of realized projects - from breathtaking landscapes, through drone shots, to professional commercial productions. The showreel demonstrates technical skills, creative approach to image composition, and aesthetic sense.`,
          text: `Year of production: 2019`,
          alt: `Showreel`,
          src: showreel,
          videoSrc: showreelVideo,
        },
        {
          titleBox: `Ultramarathon`,
          textBox: `A film documenting the extraordinary struggles of runners during an extreme mountain ultramarathon. The production uniquely showcases not only the beautiful landscapes of running routes but, above all, the emotions, determination, and strength of character of the participants. Dynamic editing, inspiring music, and unique drone shots create a moving image of human perseverance in confrontation with their own limitations.`,
          text: `Year of production: 2021`,
          alt: `Ultramarathon`,
          src: ultramaraton,
          videoSrc: ultramaratonVideo,
        },
        {
          titleBox: `Commercial spot`,
          textBox: `A short, dynamic commercial spot created for a local company. The production combines impressive product shots, professional narration, and thoughtful editing, creating an engaging advertising message. The use of modern filming techniques, including drone shots and advanced color correction, resulted in a high-quality visual material that effectively attracts the attention of potential customers.`,
          text: `Year of production: 2021`,
          alt: `Commercial spot`,
          src: spot,
          videoSrc: spotVideo,
        }
      ],
    },
  },
];

export default PORTFOLIO_CONTENT;
