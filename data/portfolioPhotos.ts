import type { Photo } from "./photos";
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

const cyprusSources = [
  {
    label: "Cyprus Island",
    url: "https://www.cyprusisland.net/cyprus-shipwrecks/demetrios-ii-shipwreck",
  },
] satisfies Photo["sources"];

export const portfolioPhotos: readonly Photo[] = [
  {
    src: cyprus2019_2,
    alt: {
      PL: "Skalista wyspa Yeronisos u zachodnich wybrzeży Cypru",
      EN: "The rocky island of Yeronisos off the west coast of Cyprus",
    },
    year: 2019,
    info: {
      PL: "Na wyspie Yeronisos archeolodzy znaleźli skorupy naczyń, na których dzieci ćwiczyły pisanie greckich liter.",
      EN: "On Yeronisos, archaeologists found pottery fragments on which children had practised writing Greek letters.",
    },
    sources: [
      {
        label: "Department of Antiquities, Cyprus · PDF 1",
        url: "https://www.culture.gov.cy/dmculture/DA/DA.nsf/All/2EC1767270AED8F9422577AE0048AAD5/%24file/PRESS%20RELEASE%202011%20english.pdf",
      },
    ],
  },
  {
    src: cyprus2019_3,
    alt: {
      PL: "Wrak frachtowca Dimitrios II wśród fal u wybrzeży Pafos na Cyprze",
      EN: "The wreck of the freighter Dimitrios II in the surf off Paphos, Cyprus",
    },
    year: 2019,
    info: {
      PL: "23 marca 1998 roku sztorm zepchnął frachtowiec na rafę kilkaset metrów od brzegu. Kadłub utknął między skałami. Całą załogę uratował śmigłowiec z brytyjskiej bazy.",
      EN: "On 23 March 1998, a storm drove the freighter onto a reef a few hundred metres offshore. The hull became wedged between the rocks. A helicopter from a British base rescued the entire crew.",
    },
    sources: [
      {
        label: "Communal Board of Chlorakas",
        url: "https://www.chloraka.org.cy/en-gb/dimitrios-ii-shipwreck/",
      },
    ],
  },
  {
    src: cyprus2019_4,
    alt: {
      PL: "Wrak Dimitrios II i fale rozbijające się o rafę u wybrzeży Pafos",
      EN: "The wreck of Dimitrios II and waves breaking over the reef off Paphos",
    },
    year: 2019,
    info: {
      PL: "Przez otwarte luki widać pustą ładownię. Po wypadku wyładowano z niej drewno, które statek wiózł z greckiej Chalkidy do Limassol.",
      EN: "The open hatches reveal an empty cargo hold. After the accident, crews unloaded the timber the ship was carrying from Chalkida in Greece to Limassol.",
    },
    sources: [
      {
        label: "Communal Board of Chlorakas",
        url: "https://www.chloraka.org.cy/en-gb/dimitrios-ii-shipwreck/",
      },
    ],
  },
  {
    src: balticSea2018,
    alt: {
      PL: "Wybrzeże Morza Bałtyckiego, Polska",
      EN: "Baltic Sea coastline, Poland",
    },
    year: 2018,
    info: {
      PL: "Spektakularne ujęcie polskiego wybrzeża Bałtyku podczas złotej godziny",
      EN: "Spectacular shot of the Polish Baltic coast during golden hour",
    },
  },
  {
    src: balticSea20182,
    alt: {
      PL: "Plaża na polskim wybrzeżu Bałtyku",
      EN: "Beach on the Polish Baltic coast",
    },
    year: 2018,
    info: {
      PL: "Piaszczyste plaże polskiego wybrzeża uchwycone z perspektywy drona",
      EN: "Sandy beaches of the Polish coast captured from a drone perspective",
    },
  },
  {
    src: balticSea20183,
    alt: {
      PL: "Falochrony na Bałtyku",
      EN: "Breakwaters on the Baltic Sea",
    },
    year: 2018,
    info: {
      PL: "Charakterystyczne drewniane falochrony chroniące polskie wybrzeże przed erozją",
      EN: "Characteristic wooden breakwaters protecting the Polish coast from erosion",
    },
  },
  {
    src: balticSea2021,
    alt: {
      PL: "Zachód słońca nad Bałtykiem",
      EN: "Sunset over the Baltic Sea",
    },
    year: 2021,
    info: {
      PL: "Magiczne kolory zachodzącego słońca nad spokojnymi wodami Bałtyku",
      EN: "Magical colors of the setting sun over the calm waters of the Baltic Sea",
    },
  },
  {
    src: balticSea20212,
    alt: {
      PL: "Molo w Sopocie z lotu ptaka",
      EN: "Aerial view of Sopot Pier",
    },
    year: 2021,
    info: {
      PL: "Najdłuższe drewniane molo w Europie (511,5 m) sfotografowane z drona",
      EN: "The longest wooden pier in Europe (511.5 m) photographed from a drone",
    },
  },
  {
    src: balticSea20213,
    alt: {
      PL: "Falochron portowy w Gdyni",
      EN: "Gdynia harbor breakwater",
    },
    year: 2021,
    info: {
      PL: "Charakterystyczny falochron w porcie gdyńskim uchwycony podczas spokojnego dnia",
      EN: "Characteristic breakwater in Gdynia harbor captured during a calm day",
    },
  },
  {
    src: bulgaria2017,
    alt: {
      PL: "Wybrzeże Morza Czarnego, Bułgaria",
      EN: "Black Sea coast, Bulgaria",
    },
    year: 2017,
    info: {
      PL: "Malownicze wybrzeże Bułgarii z charakterystycznymi formacjami skalnymi",
      EN: "Picturesque Bulgarian coastline with characteristic rock formations",
    },
  },
  {
    src: bulgaria20172,
    alt: {
      PL: "Plaża w Złotych Piaskach, Bułgaria",
      EN: "Golden Sands Beach, Bulgaria",
    },
    year: 2017,
    info: {
      PL: "Jeden z najpopularniejszych kurortów bułgarskich, znany ze złocistego piasku i czystej wody",
      EN: "One of Bulgaria's most popular resorts, known for its golden sand and clear water",
    },
  },
  {
    src: bulgaria20173,
    alt: {
      PL: "Zatoka w Nessebarze, Bułgaria",
      EN: "Bay in Nessebar, Bulgaria",
    },
    year: 2017,
    info: {
      PL: "Historyczne miasto Nessebar położone na malowniczym półwyspie, wpisane na listę UNESCO",
      EN: "Historic town of Nessebar located on a picturesque peninsula, listed as UNESCO World Heritage",
    },
  },
  {
    src: bulgaria20174,
    alt: {
      PL: "Panorama wybrzeża w Sozopolu, Bułgaria",
      EN: "Coastal panorama of Sozopol, Bulgaria",
    },
    year: 2017,
    info: {
      PL: "Jedno z najstarszych miast na bułgarskim wybrzeżu z piękną starówką i widokiem na morze",
      EN: "One of the oldest towns on the Bulgarian coast with a beautiful old town and sea view",
    },
  },
  {
    src: church2019,
    alt: {
      PL: "Kościół w karpackiej dolinie",
      EN: "Church in a Carpathian valley",
    },
    year: 2019,
    info: {
      PL: "Tradycyjny polski kościół drewniany w otoczeniu spektakularnego górskiego krajobrazu",
      EN: "Traditional Polish wooden church surrounded by spectacular mountain landscape",
    },
  },
  {
    src: glogowMlp,
    alt: {
      PL: "Park logistyczny w Głogowie Małopolskim",
      EN: "Logistics park in Głogów Małopolski",
    },
    year: 2021,
    info: {
      PL: "Nowoczesny park logistyczny i przemysłowy uchwycony z lotu ptaka",
      EN: "Modern logistics and industrial park captured from a bird's eye view",
    },
  },
  {
    src: corinthCanal2017,
    alt: { PL: "Kanał Koryncki, Grecja", EN: "Corinth Canal, Greece" },
    year: 2017,
    info: {
      PL: "Imponujący Kanał Koryncki o długości 6,4 km i szerokości zaledwie 21 metrów",
      EN: "The impressive Corinth Canal, 6.4 km long and only 21 meters wide",
    },
  },
  {
    src: greece2017,
    alt: {
      PL: "Zatoka w rejonie Peloponezu, Grecja",
      EN: "Bay in the Peloponnese region, Greece",
    },
    year: 2017,
    info: {
      PL: "Malownicza grecka zatoka z krystalicznie czystą wodą w odcieniach turkusu",
      EN: "Picturesque Greek bay with crystal clear water in shades of turquoise",
    },
  },
  {
    src: greece20172,
    alt: {
      PL: "Wybrzeże Zatoki Korynckiej, Grecja",
      EN: "Coast of the Corinthian Gulf, Greece",
    },
    year: 2017,
    info: {
      PL: "Malownicze wybrzeże Grecji z zielonymi wzgórzami schodzącymi do lazurowego morza",
      EN: "Picturesque Greek coastline with green hills descending to the azure sea",
    },
  },
  {
    src: greece2018,
    alt: {
      PL: "Zatoka na Zakynthos, Grecja",
      EN: "Bay on Zakynthos, Greece",
    },
    year: 2018,
    info: {
      PL: "Spektakularny widok na zatokę Navagio na Zakynthos z jej słynną plażą i wrakiem statku",
      EN: "Spectacular view of Navagio Bay on Zakynthos with its famous beach and shipwreck",
    },
  },
  {
    src: greece20182,
    alt: {
      PL: "Plaża Porto Katsiki, Lefkada, Grecja",
      EN: "Porto Katsiki Beach, Lefkada, Greece",
    },
    year: 2018,
    info: {
      PL: "Jedna z najpiękniejszych plaż Grecji z stromymi białymi klifami i turkusową wodą",
      EN: "One of Greece's most beautiful beaches with steep white cliffs and turquoise water",
    },
  },
  {
    src: greece20183,
    alt: {
      PL: "Wybrzeże Kefalinii, Grecja",
      EN: "Coastline of Kefalonia, Greece",
    },
    year: 2018,
    info: {
      PL: "Malownicze wybrzeże Kefalinii z charakterystycznymi skalistymi formacjami",
      EN: "Picturesque coastline of Kefalonia with characteristic rocky formations",
    },
  },
  {
    src: greece20184,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: greece20185,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: greece20186,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: castle2017,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: castle20172,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: castle20173,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: colorfulBridge2017,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: gdynia2017,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: roundFootbridge2017,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: roundFootbridge20182,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: roundFootbridge20183,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: roundFootbridge20184,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: roundFootbridge2018,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: spain2019,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: spain20192,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: svetiStefan2018,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: svetiStefan20182,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: tadeuszMazowieckiBridge2017,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: tadeuszMazowieckiBridge20172,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: tadeuszMazowieckiBridge2018,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: mountains2018,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: przemyska2017,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: przemyska20172,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: sanIntoTheWisla2019,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: wislokIntoTheSan2019,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: wislokIntoTheSan20192,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: wislokIntoTheSan20193,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: zakrowek2019,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
  {
    src: zakrowek20192,
    alt: { PL: "Wyspa Yeronissos Cypr", EN: "Yeronissos Island Cyprus" },
    year: 2019,
    info: { PL: "Andrzej był tutaj", EN: "Andrzej was here" },
    sources: cyprusSources,
  },
];
