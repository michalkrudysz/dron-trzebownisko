import type { Localized } from "./language";
import type { Photo } from "./photos";
import type { Source } from "./source";
import jasionkaChurch2017 from "../src/assets/municipality-of-trzebownisko/jasionka/jasionka-church-2017.png";
import jasionkaChurch2017_2 from "../src/assets/municipality-of-trzebownisko/jasionka/jasionka-church-2017-2.png";
import jasionkaAirport2018 from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018.png";
import jasionkaAirport2018_2 from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018-2.png";
import jasionkaAirport2018_3 from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018-3.png";
import jasionkaAirport2018_4 from "../src/assets/municipality-of-trzebownisko/jasionka/airport-2018-4.png";
import lakaChurch2017 from "../src/assets/municipality-of-trzebownisko/laka/laka-church-2017.png";
import lakaChurch2017_2 from "../src/assets/municipality-of-trzebownisko/laka/laka-church-2017-2.png";
import lakaChurch2017_3 from "../src/assets/municipality-of-trzebownisko/laka/laka-church-2017-3.png";
import nursingHome2017 from "../src/assets/municipality-of-trzebownisko/laka/nursing-home-2017.png";
import nursingHome2017_2 from "../src/assets/municipality-of-trzebownisko/laka/nursing-home-2017-2.png";
import oldGranary2017 from "../src/assets/municipality-of-trzebownisko/laka/old-granary-2017.png";
import oldGranary2017_2 from "../src/assets/municipality-of-trzebownisko/laka/old-granary-2017-2.png";
import oldGranary2017_3 from "../src/assets/municipality-of-trzebownisko/laka/old-granary-2017-3.png";
import school2017 from "../src/assets/municipality-of-trzebownisko/laka/school-2017.png";
import school2017_2 from "../src/assets/municipality-of-trzebownisko/laka/school-2017-2.png";
import church2019 from "../src/assets/municipality-of-trzebownisko/laka/church-2019.png";
import church2019_2 from "../src/assets/municipality-of-trzebownisko/laka/church-2019-2.png";
import lukawiecChurch2017 from "../src/assets/municipality-of-trzebownisko/lukawiec/church-2017.png";
import lukawiecChurch2017_2 from "../src/assets/municipality-of-trzebownisko/lukawiec/church-2017-2.png";
import lukawiecChurch2019 from "../src/assets/municipality-of-trzebownisko/lukawiec/church-2019.png";
import lukawiecChurch2019_2 from "../src/assets/municipality-of-trzebownisko/lukawiec/church-2019-2.png";
import lukawiecBridge2018 from "../src/assets/municipality-of-trzebownisko/lukawiec/bridge-3V2018.png";
import lukawiecBridge2018_2 from "../src/assets/municipality-of-trzebownisko/lukawiec/bridge-2-3V2018.png";
import nowaWiesIceRink2019 from "../src/assets/municipality-of-trzebownisko/nowa-wes/ice-rink-2019.png";
import nowaWiesIceRink2019_2 from "../src/assets/municipality-of-trzebownisko/nowa-wes/ice-rink-2019-2.png";
import stobiernaChurch2017 from "../src/assets/municipality-of-trzebownisko/stobierna/church-2017.png";
import stobiernasSchool2017 from "../src/assets/municipality-of-trzebownisko/stobierna/school-2017.png";
import stobiernaSchool2017_2 from "../src/assets/municipality-of-trzebownisko/stobierna/school-2017-2.png";
import stobiernaSchool2017_3 from "../src/assets/municipality-of-trzebownisko/stobierna/school-2017-3.png";
import terliczkaChurch2017 from "../src/assets/municipality-of-trzebownisko/terliczka/church-2017.png";
import terliczkaFootbridge2017 from "../src/assets/municipality-of-trzebownisko/terliczka/footbridge-2017.png";
import terliczkaHighwayInterchange2017 from "../src/assets/municipality-of-trzebownisko/terliczka/highway-interchange-2017.png";
import terliczkaWaterfall2017 from "../src/assets/municipality-of-trzebownisko/terliczka/waterfall-2017.png";
import terliczkaWaterfall2017_2 from "../src/assets/municipality-of-trzebownisko/terliczka/waterfall-2-2017.png";
import terliczkaWaterfall2017_3 from "../src/assets/municipality-of-trzebownisko/terliczka/waterfall-3-2017.png";
import terliczkaFootbridge2019 from "../src/assets/municipality-of-trzebownisko/terliczka/footbridge-2019.png";
import trzebowniskoChurch2017 from "../src/assets/municipality-of-trzebownisko/trzebownisko/church-2017.png";
import trzebowniskoSchool2017 from "../src/assets/municipality-of-trzebownisko/trzebownisko/school-2017.png";
import trzebowniskoSchool2017_2 from "../src/assets/municipality-of-trzebownisko/trzebownisko/school-2017-2.png";
import wolkaPodlesnaChurch2017 from "../src/assets/municipality-of-trzebownisko/wolka-podlesna/church-2017.png";
import wolkaPodlesnaFootballStadium2017 from "../src/assets/municipality-of-trzebownisko/wolka-podlesna/football-stadium-2017.png";
import zaczernieSchool2018 from "../src/assets/municipality-of-trzebownisko/zaczernie/school-2018.png";
import zaczernieSchool2018_2 from "../src/assets/municipality-of-trzebownisko/zaczernie/school-2018-2.png";

export type MunicipalityLocation = {
  name:
    | "Jasionka"
    | "Łąka"
    | "Łukawiec"
    | "Nowa Wieś"
    | "Stobierna"
    | "Terliczka"
    | "Trzebownisko"
    | "Wólka Podleśna"
    | "Zaczernie";
  menuOrder: number;
  description: Localized<string>;
  source: Source;
  materials: readonly Photo[];
};

const MUNICIPALITY_OF_TRZEBOWNISKO: readonly MunicipalityLocation[] = [
  {
    name: "Jasionka",
    menuOrder: 4,
    description: {
      PL: "Z lotniska w Jasionce do centrum Rzeszowa jest w linii prostej 7,8\u00a0km. Z góry widać, co ułatwia tu samolotom podejście do lądowania. Teren jest płaski, a wokół lotniska nie ma wysokiej zabudowy.",
      EN: "Jasionka’s airport is 7.8\u00a0km from the centre of Rzeszów as the crow flies. The aerial view shows why the approach is so clear. The land is flat and there are no tall buildings around the airport.",
    },
    source: {
      label: "Port Lotniczy Rzeszów-Jasionka",
      url: "https://www.rzeszowairport.pl/pl/lotnisko/dla-przewoznikow/informacje-o-lotnisku",
    },
    materials: [
      {
        src: jasionkaAirport2018,
        alt: {
          PL: "Terminal pasażerski lotniska Rzeszów-Jasionka od strony parkingu",
          EN: "The passenger terminal at Rzeszów-Jasionka Airport seen from the car park",
        },
        year: 2018,
        info: {
          PL: "Pasy aluminiowej blachy na łukowym dachu terminalu mają do 70 metrów długości. Maszyna ustawiona na placu budowy profilowała je i podawała prosto na dach.",
          EN: "The aluminium strips on the terminal’s curved roof are up to 70 metres long. A machine on site shaped the strips and fed them straight onto the roof.",
        },
        sources: [
          {
            label: "GospodarkaPodkarpacka.pl",
            url: "https://gospodarkapodkarpacka.pl/news/view/1765/terminal-pasazerski-w-jasionce-trwaja-ostatnie-prace",
          },
        ],
      },
      {
        src: jasionkaAirport2018_2,
        alt: {
          PL: "Terminal i wieża kontroli lotów na lotnisku Rzeszów-Jasionka",
          EN: "The terminal and control tower at Rzeszów-Jasionka Airport",
        },
        year: 2018,
        info: {
          PL: "Wieża po lewej ma 33 metry wysokości. Z jej przeszklonej kabiny kontrolerzy widzą cały pas startowy o długości 3,2 km.",
          EN: "The tower on the left stands 33 metres tall. From its glass-walled cab, air traffic controllers can see the full length of the 3.2 km runway.",
        },
        sources: [
          {
            label: "GospodarkaPodkarpacka.pl",
            url: "https://gospodarkapodkarpacka.pl/news/view/5867/jasionka-wieza-kontroli-lotow-juz-gotowa",
          },
          {
            label: "Jasionka przez wieki · PDF 152–153",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Monografia-Jasionka-przez-wieki-2015.pdf#page=152",
          },
        ],
      },
      {
        src: jasionkaAirport2018_3,
        alt: {
          PL: "Centrum Wystawienniczo-Kongresowe i terminal lotniska w Jasionce",
          EN: "The Exhibition and Congress Centre and airport terminal in Jasionka",
        },
        year: 2018,
        info: {
          PL: "We wrześniu 2016 roku pod szklaną kopułą usypano tor imitujący powierzchnię Marsa. Podczas zawodów European Rover Challenge łaziki zbudowane przez studentów miały tu wykonać odwiert i pobrać próbki gruntu.",
          EN: "In September 2016, organisers built a course under the glass dome to recreate the surface of Mars. One task for the student-built rovers in the European Rover Challenge was to drill into the ground and collect soil samples.",
        },
        sources: [
          {
            label: "European Rover Challenge",
            url: "https://roverchallenge.eu/pl/erc-czyli-cztery-kosmiczne-dni-w-podkarpackiem/",
          },
          {
            label: "Space24",
            url: "https://space24.pl/polacy-triumfuja-w-europejskich-zawodach-lazikow-marsjanskich-relacja",
          },
        ],
      },
      {
        src: jasionkaAirport2018_4,
        alt: {
          PL: "Centrum Wystawienniczo-Kongresowe w Jasionce od strony ronda",
          EN: "Jasionka Exhibition and Congress Centre seen from the roundabout",
        },
        year: 2018,
        info: {
          PL: "W częściowo przeszklonej kopule hali po prawej zamontowano płaskie szyby w kształcie trapezów. Ich kształt zmienia się z rzędu na rząd, by oddać krzywiznę kopuły.",
          EN: "The exhibition hall on the right has a partially glazed dome. Its flat, trapezoidal panes vary in shape from one row to the next to follow the curve of the dome.",
        },
        sources: [
          {
            label: "PRESS GLASS",
            url: "https://www.pressglass.com/pl/g2a-arena-harmonijne-odwzorowanie-sferycznych-ksztaltow-z-plaskich-formatek-szkla/",
          },
        ],
      },
      {
        src: jasionkaChurch2017,
        alt: {
          PL: "Kościół Matki Bożej Nieustającej Pomocy i szkoła w Jasionce",
          EN: "Our Lady of Perpetual Help Church and the school in Jasionka",
        },
        year: 2017,
        info: {
          PL: "W 1996 roku na dawnym boisku przy szkole w Jasionce rozpoczęła się budowa kościoła. Codziennie przy kopaniu fundamentów pomagało kilkadziesiąt osób.",
          EN: "Work on the church began in 1996 on a former playing field next to the school in Jasionka. Dozens of people dug the foundation trenches each day.",
        },
        sources: [
          {
            label: "Jasionka przez wieki · PDF 78, 87",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Monografia-Jasionka-przez-wieki-2015.pdf#page=78",
          },
        ],
      },
      {
        src: jasionkaChurch2017_2,
        alt: {
          PL: "Fasada kościoła w Jasionce z oknem w kształcie krzyża",
          EN: "The façade of Jasionka’s parish church with its cross-shaped window",
        },
        year: 2017,
        info: {
          PL: "W centrum kościoła w Jasionce znajduje się obraz Matki Bożej Nieustającej Pomocy. Namalowała go siostra Maria Dorota Kot z pobliskiej Stobiernej.",
          EN: "A painting of Our Lady of Perpetual Help hangs in the centre of the church in Jasionka. It was painted by Sister Maria Dorota Kot from nearby Stobierna.",
        },
        sources: [
          {
            label: "Jasionka przez wieki · PDF 79",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Monografia-Jasionka-przez-wieki-2015.pdf#page=79",
          },
        ],
      },
    ],
  },
  {
    name: "Łąka",
    menuOrder: 2,
    description: {
      PL: "Pałac, park i spichlerz w Łące były kiedyś częścią jednego majątku. Do dziś zachowały się też dawne stajnie i XVIII-wieczna brama wjazdowa. Z jeszcze wcześniejszego dworu Kostków przetrwały dwa poziomy piwnic.",
      EN: "The palace, park and granary in Łąka once formed part of a single estate. The stables and the 18th-century gate still stand. Two levels of cellars survive from an earlier manor that belonged to the Kostka family.",
    },
    source: {
      label: "Powiat Rzeszowski",
      url: "https://powiat.rzeszowski.pl/aktualnosci/laka-palac-folwark-i-slady-dawnej-rezydencji/",
    },
    materials: [
      {
        src: lakaChurch2017,
        alt: {
          PL: "Kościół św. Onufrego w Łące od północnego zachodu",
          EN: "St Onuphrius Church in Łąka seen from the northwest",
        },
        year: 2017,
        info: {
          PL: "W 1742 roku książę Paweł Sanguszko wznowił po latach budowę kościoła w Łące. Budowniczowie rozebrali zniszczone mury i na dawnych fundamentach wznieśli dzisiejszą świątynię.",
          EN: "In 1742, Prince Paweł Sanguszko resumed work on the church in Łąka after a long pause. The builders took down the weathered walls and built the present church on the original foundations.",
        },
        sources: [
          {
            label: "Parafia św. Onufrego w Łące",
            url: "https://parafialaka.pl/historia_parafii",
          },
          {
            label: "Narodowy Instytut Dziedzictwa",
            url: "https://zabytek.pl/pl/obiekty/laka-zespol-kosciola-parafialnego-pw-sw-onufrego",
          },
        ],
      },
      {
        src: lakaChurch2017_2,
        alt: {
          PL: "Kościół św. Onufrego w Łące i dzwonnica przy bramie",
          EN: "St Onuphrius Church in Łąka and the bell tower by the gate",
        },
        year: 2017,
        info: {
          PL: "Na trzeciej, najwyższej kondygnacji dzwonnicy są cztery łukowe otwory, po jednym na każdą stronę świata. Z tej perspektywy widać dwa z nich.",
          EN: "The bell tower’s third and highest level has four arched openings, one facing each cardinal direction. Two are visible from this angle.",
        },
        sources: [
          {
            label: "Narodowy Instytut Dziedzictwa",
            url: "https://zabytek.pl/pl/obiekty/laka-zespol-kosciola-parafialnego-pw-sw-onufrego",
          },
        ],
      },
      {
        src: lakaChurch2017_3,
        alt: {
          PL: "Kościół św. Onufrego i dzwonnica w Łące od wschodu",
          EN: "St Onuphrius Church and bell tower in Łąka seen from the east",
        },
        year: 2017,
        info: {
          PL: "Na prawo od dzwonnicy, na drugim końcu muru, stoi niewielki budynek na planie kwadratu. Zaznaczono go już na mapie katastralnej Łąki z 1849 roku.",
          EN: "A small square building stands at the far end of the wall to the right of the bell tower. It already appears on the 1849 cadastral map of Łąka.",
        },
        sources: [
          {
            label: "Narodowy Instytut Dziedzictwa",
            url: "https://zabytek.pl/pl/obiekty/laka-zespol-kosciola-parafialnego-pw-sw-onufrego",
          },
        ],
      },
      {
        src: church2019,
        alt: {
          PL: "Kościół św. Onufrego i dzwonnica w Łące od południowego zachodu",
          EN: "St Onuphrius Church and its bell tower in Łąka from the southwest",
        },
        year: 2019,
        info: {
          PL: "W październiku 1941 roku dzwony w Łące zabrzmiały po raz ostatni na odpuście Matki Bożej Różańcowej. Na rozkaz niemieckich władz wywieziono je do Rzeszowa, a parafia dostała pokwitowanie na 519 kg metalu.",
          EN: "In October 1941, the bells of Łąka rang for the last time on the feast of Our Lady of the Rosary. They were taken to Rzeszów on orders from the German authorities, and the parish was given a receipt for 519 kg of metal.",
        },
        sources: [
          {
            label: "Resovia Sacra 4 · PDF 21–22",
            url: "https://bazhum.muzhp.pl/media/texts/resovia-sacra-studia-teologiczno-filozoficzne-diecezji-rzeszowskiej/1997-tom-4/resovia_sacra_studia_teologiczno_filozoficzne_diecezji_rzeszowskiej-r1997-t4-s243-276.pdf#page=21",
          },
        ],
      },
      {
        src: church2019_2,
        alt: {
          PL: "Kościół św. Onufrego w Łące na tle pól, widok od południowego wschodu",
          EN: "St Onuphrius Church in Łąka seen from the southeast, with fields beyond",
        },
        year: 2019,
        info: {
          PL: "Niższy, srebrzysty dach kościoła w Łące kryje prezbiterium. Pod jego posadzką znajduje się krypta ze sklepieniem kolebkowym.",
          EN: "The lower, silvery roof of the church in Łąka covers the chancel. A barrel-vaulted crypt lies beneath the chancel floor.",
        },
        sources: [
          {
            label: "Narodowy Instytut Dziedzictwa",
            url: "https://zabytek.pl/pl/obiekty/laka-zespol-kosciola-parafialnego-pw-sw-onufrego",
          },
        ],
      },
      {
        src: nursingHome2017,
        alt: {
          PL: "Pałac w Łące i alejka do fontanny widziane z góry",
          EN: "The palace in Łąka and the path to the fountain seen from above",
        },
        year: 2017,
        info: {
          PL: "Sanguszkowie założyli przy pałacu w Łące ogród włoski. Później Aleksander Morski i jego syn Ignacy przekształcili go w park w stylu angielskim, którego układ widać na mapie z 1849 roku.",
          EN: "The Sanguszko family laid out an Italian garden at the palace in Łąka. Aleksander Morski and his son Ignacy later turned it into an English landscape park whose layout appears on a map from 1849.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · PDF 40",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Gminny-Program-Opieki-nad-Zabytkami-Gminy-Trzebownisko.pdf#page=40",
          },
        ],
      },
      {
        src: nursingHome2017_2,
        alt: {
          PL: "Wejście do pałacu w Łące i kolisty plac z fontanną",
          EN: "The entrance to Łąka Palace and the circular courtyard with a fountain",
        },
        year: 2017,
        info: {
          PL: "W 1835 roku hrabia Alfred Potocki kupił majątek w Łące. Założył tu fabrykę sukna, która działała tylko przez krótki czas.",
          EN: "In 1835, Count Alfred Potocki bought the Łąka estate. The woollen mill he set up here operated only briefly.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · PDF 39",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Gminny-Program-Opieki-nad-Zabytkami-Gminy-Trzebownisko.pdf#page=39",
          },
          {
            label: "Powiat Rzeszowski",
            url: "https://powiat.rzeszowski.pl/aktualnosci/laka-palac-folwark-i-slady-dawnej-rezydencji/",
          },
        ],
      },
      {
        src: oldGranary2017,
        alt: {
          PL: "Spichlerz dworski w Łące przed remontem, widok od północy",
          EN: "The estate granary in Łąka before restoration, viewed from the north",
        },
        year: 2017,
        info: {
          PL: "Spichlerz w Łące wznieśli Morscy. Z inwentarza folwarku z 1818 roku wiemy, że dach pokrywał wówczas drewniany gont.",
          EN: "The Morski family built the granary in Łąka. An 1818 inventory of the estate records that the roof was then covered with wooden shingles.",
        },
        sources: [
          {
            label: "Łącki spichlerz · PDF 40",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Lacki-Spichlerz.pdf#page=40",
          },
        ],
      },
      {
        src: oldGranary2017_2,
        alt: {
          PL: "Front i ściana szczytowa spichlerza w Łące przed remontem",
          EN: "The front and gable end of the granary in Łąka before restoration",
        },
        year: 2017,
        info: {
          PL: "Tuż nad daszkiem wejściowym, między dwiema parami okien, widać pas odsłoniętych cegieł. To ślad po zamurowanych drzwiach balkonowych na piętrze spichlerza.",
          EN: "Just above the entrance canopy, a patch of exposed brickwork between two pairs of windows marks a former balcony doorway that was bricked up.",
        },
        sources: [
          {
            label: "Łącki spichlerz · PDF 89",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Lacki-Spichlerz.pdf#page=89",
          },
        ],
      },
      {
        src: oldGranary2017_3,
        alt: {
          PL: "Spichlerz w Łące przed remontem i sąsiednie boiska",
          EN: "The granary in Łąka before renovation and the nearby sports grounds",
        },
        year: 2017,
        info: {
          PL: "W styczniu 2022 roku w odnowionym spichlerzu otwarto Centrum Kultury i Sztuki w Łące. Wśród jego pracowni znalazła się ciemnia do wywoływania zdjęć analogowych.",
          EN: "The Łąka Arts and Culture Centre opened in the restored granary in January 2022. Its facilities included a darkroom for film photography.",
        },
        sources: [
          {
            label: "Łącki spichlerz · PDF 9, 81",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Lacki-Spichlerz.pdf#page=9",
          },
        ],
      },
      {
        src: school2017,
        alt: {
          PL: "Zespół Szkół w Łące od strony głównego wejścia, z boiskami w tle",
          EN: "Main entrance to Łąka School Complex with the sports grounds beyond",
        },
        year: 2017,
        info: {
          PL: "W starej szkole w Łące brakowało już sal, a drewniane stropy zaczęły pękać. W 1990 roku mieszkańcy powołali komitet budowy nowej szkoły, którą widać na zdjęciu.",
          EN: "The old school in Łąka was running out of classroom space, and its timber ceilings had begun to crack. In 1990, villagers formed a committee to build the new school pictured here.",
        },
        sources: [
          {
            label: "Zespół Szkół w Łące",
            url: "https://zslaka.pl/historia-szkoly/",
          },
        ],
      },
      {
        src: school2017_2,
        alt: {
          PL: "Szkoła w Łące od strony boisk z dziedzińcem między skrzydłami",
          EN: "Łąka school and its courtyard seen from the playing fields",
        },
        year: 2017,
        info: {
          PL: "Wiejski Ośrodek Zdrowia w Łące przeniósł się do zachodniej części budynku szkoły. Później otwarto tam też punkt apteczny.",
          EN: "The village health centre in Łąka moved into the western part of the school building. A pharmacy outlet later opened there too.",
        },
        sources: [
          {
            label: "100 lat OSP w Łące · PDF 110",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/100-Lat-Ochotniczej-Strazy-Pozarnej-w-Lace.pdf#page=110",
          },
        ],
      },
    ],
  },
  {
    name: "Łukawiec",
    menuOrder: 3,
    description: {
      PL: "Łukawiec i sąsiednia Łąka leżały kiedyś na lewym brzegu Wisłoka. W XVIII wieku powódź zmieniła bieg rzeki i obie wsie znalazły się na prawym brzegu. Śladem dawnego koryta jest Wisłoczysko.",
      EN: "Łukawiec and neighbouring Łąka once stood on the left bank of the Wisłok. An 18th-century flood changed the course of the river, leaving both villages on its right bank. A remnant of the old riverbed is known as Wisłoczysko.",
    },
    source: {
      label:
        "R. Bereś, „Trzebownisko – odkrywamy dziedzictwo” (2026, PDF, 62 MB)",
      url: "https://trzebownisko.pl/wp-content/uploads/2026/09/Trzebownisko-Odkrywamy-Dziedzictwo-Wydanie-rozszerzone.pdf#page=16",
    },
    materials: [
      {
        src: lukawiecChurch2017,
        alt: {
          PL: "Parafia pw. Miłosierdzia Bożego",
          EN: "Parish of Divine Mercy",
        },
        year: 2017,
        info: {
          PL: `Parafia w Łukawcu została utworzona 12 września 1977 roku, przekształcając dom Zofii Gaweł w kaplicę. Następnego roku, 21 lipca, bp Ignacy Tokarczuk nadał jej status samodzielnego ośrodka duszpasterskiego. W trakcie swojej historii, parafia świadkowała wielu ważnym wydarzeniom, włącznie z rozpoczęciem budowy nowego kościoła w kwietniu 1979 roku, a także przeżyła liczne misje i wizytacje kanoniczne, z najnowszą w lipcu 2014 roku. Na terenie parafii odbywały się również uroczystości prymicyjne i przeprowadzono plebiscyt dotyczący przynależności parafialnej, który uzyskał poparcie większości mieszkańców. Od 1987 roku funkcjonuje tutaj chór przykościelny, a z czasem powstały kolejne grupy duszpasterskie i społecznościowe. Obecnie parafia liczy około 1100 wiernych i odgrywa aktywną rolę w duchowym i społecznym życiu lokalnej społeczności.`,
          EN: `The parish in Łukawiec was established on September 12, 1977, by converting Zofia Gaweł’s house into a chapel. The following year, on July 21, Bishop Ignacy Tokarczuk granted it the status of an independent pastoral center. Throughout its history, the parish has witnessed many significant events, including the beginning of the construction of a new church in April 1979, as well as numerous missions and canonical visitations, the most recent being in July 2014. The parish also hosted first Mass celebrations and conducted a plebiscite regarding parish affiliation, which received the support of the majority of residents. Since 1987, there has been a church choir functioning here, and over time, additional pastoral and community groups have been formed. Currently, the parish has about 1100 faithful and plays an active role in the spiritual and social life of the local community.`,
        },
        sources: [
          {
            label: `lukawiec-mb.pl`,
            url: `https://lukawiec-mb.pl/historia/`,
          },
        ],
      },
      {
        src: lukawiecChurch2017_2,
        alt: {
          PL: `Parafia pw. Św. Apostołów Piotra i Pawła`,
          EN: "Parish of St. Apostles Peter and Paul",
        },
        year: 2017,
        info: {
          PL: `Parafia Rzymskokatolicka pw. św. Apostołów Piotra i Pawła w Łukawcu Dolnym została erygowana 18 sierpnia 2001 roku. Obszar ten, historycznie związany z Rzeszowem-Staromieściem, przez wieki należał do różnych parafii, co skłoniło do budowy lokalnego kościoła w latach 80. przez ks. Władysława Kopocińskiego.`,
          EN: `The Roman Catholic Parish of Saints Peter and Paul in Łukawiec Dolny was established on August 18, 2001. This area, historically associated with Rzeszów-Staromieście, belonged to various parishes over the centuries, which led to the construction of a local church in the 1980s by Father Władysław Kopociński.`,
        },
        sources: [
          {
            label: `parafialukawiecdolny.pl`,
            url: `https://parafialukawiecdolny.pl/?page_id=35`,
          },
        ],
      },
      {
        src: lukawiecChurch2019,
        alt: {
          PL: `Parafia pw. Św. Apostołów Piotra i Pawła`,
          EN: "Parish of St. Apostles Peter and Paul",
        },
        year: 2019,
        info: {
          PL: `Budowa kościoła w Łukawcu Dolnym rozpoczęła się w październiku 1985 roku według projektów architekta Romana Orlewskiego i konstruktora Władysława Jagiełły. Kamień węgielny został poświęcony przez bp. Ignacego Tokarczuka 22 czerwca 1986 roku, a sama świątynia została poświęcona 19 czerwca 1989 roku, otrzymując wezwanie Świętych Apostołów Piotra i Pawła.`,
          EN: `The construction of the church in Łukawiec Dolny began in October 1985 according to the designs of architect Roman Orlewski and constructor Władysław Jagiełło. The cornerstone was blessed by Bishop Ignacy Tokarczuk on June 22, 1986, and the church itself was consecrated on June 19, 1989, receiving the dedication of Saints Peter and Paul.`,
        },
        sources: [
          {
            label: `parafialukawiecdolny.pl`,
            url: `https://parafialukawiecdolny.pl/?page_id=35`,
          },
        ],
      },
      {
        src: lukawiecChurch2019_2,
        alt: {
          PL: `Parafia pw. Św. Apostołów Piotra i Pawła`,
          EN: "Parish of St. Apostles Peter and Paul",
        },
        year: 2019,
        info: {
          PL: `Parafia szybko się rozwinęła, zyskując około 1000 wiernych. Pierwszym proboszczem został mianowany ks. Jerzy Kowal, który zorganizował życie parafialne, w tym grupy duszpasterskie oraz katolickie organizacje. Proboszcz Kowal zbudował również plebanię i nadzorował prace upiększające kościół.`,
          EN: `The parish quickly developed, gaining around 1000 faithful. The first pastor was appointed Father Jerzy Kowal, who organized parish life, including pastoral groups and Catholic organizations. Father Kowal also built the rectory and oversaw the beautification works of the church.`,
        },
        sources: [
          {
            label: `parafialukawiecdolny.pl`,
            url: `https://parafialukawiecdolny.pl/?page_id=35`,
          },
        ],
      },
      {
        src: lukawiecBridge2018,
        alt: {
          PL: `Budowa mostu Łukawiec - Wólka Podleśna`,
          EN: `Łukawiec - Wólka Podleśna Bridge`,
        },
        year: 2018,
        info: {
          PL: `Dnia 7 grudnia 2017 roku w urzędzie gminy Trzebownisko zawarto umowę dotyczącą rozbudowy drogi gminnej w Łukawcu i Wólce Podleśnej, w tym konstrukcji mostu nad Wisłokiem. Projekt ten był współfinansowany przez Regionalny Program Operacyjny Województwa Podkarpackiego i miał na celu przyczynienie się do rozwoju ekonomii z niską emisją oraz podniesienie jakości mobilności lokalnych mieszkańców przez ulepszenie transportu publicznego. Łączny koszt tej inwestycji oszacowano na 25 636 235,64 zł brutto, z czego ponad 9 milionów złotych pochodziło z dofinansowania unijnego. Prace wykonała firma Skanska S.A.`,
          EN: `On December 7, 2017, a contract was signed at the Trzebownisko municipality office regarding the expansion of the municipal road in Łukawiec and Wólka Podleśna, including the construction of a bridge over the Wisłok River. This project was co-financed by the Regional Operational Program of the Podkarpackie Voivodeship and aimed to contribute to the development of a low-emission economy and to improve the quality of mobility for local residents by enhancing public transportation. The total cost of this investment was estimated at PLN 25,636,235.64 gross, of which over PLN 9 million came from EU funding. The work was carried out by Skanska S.A.`,
        },
        sources: [
          {
            label: `trzebownisko.pl`,
            url: `https://trzebownisko.pl/?c=mdAktualnosci-cmPokazTresc-410-2330`,
          },
        ],
      },
      {
        src: lukawiecBridge2018_2,
        alt: {
          PL: `Budowa mostu Łukawiec - Wólka Podleśna`,
          EN: `Łukawiec - Wólka Podleśna Bridge`,
        },
        year: 2018,
        info: {
          PL: `Inwestycja przewidziała nie tylko budowę mostu, ale również infrastrukturę wspierającą zrównoważony transport, taką jak ścieżki rowerowe, chodniki oraz zatoki autobusowe. Całość projektu obejmowała stworzenie 3-kilometrowej ścieżki rowerowej i chodnika wzdłuż łącznika między Łukawcem, Jasionką a Medynią Głogowską, co ma znacząco poprawić dostępność i bezpieczeństwo komunikacyjne w regionie.`,
          EN: `The investment included not only the construction of the bridge but also infrastructure supporting sustainable transport, such as bicycle paths, sidewalks, and bus bays. The entire project involved the creation of a 3-kilometer bicycle path and sidewalk along the connector between Łukawiec, Jasionka, and Medynia Głogowska, which is expected to significantly improve accessibility and traffic safety in the region.`,
        },
        sources: [
          {
            label: `trzebownisko.pl`,
            url: `https://trzebownisko.pl/?c=mdAktualnosci-cmPokazTresc-410-2330`,
          },
        ],
      },
    ],
  },
  {
    name: "Nowa Wieś",
    menuOrder: 7,
    description: {
      PL: "Na zimowych zdjęciach z Nowej Wsi widać łyżwiarzy na Orliku. W tej samej miejscowości działa kryta pływalnia z sześcioma torami o długości 25\u00a0metrów. Na zewnątrz budynku wije się zjeżdżalnia długa na 61,5\u00a0metra.",
      EN: "The winter photos show skaters at the Orlik sports complex in Nowa Wieś. The village also has an indoor pool with six 25-metre lanes. A 61.5-metre water slide winds around the outside of the building.",
    },
    source: {
      label: "OSiR w Trzebownisku",
      url: "https://basentrzebownisko.pl/strefa-wody/",
    },
    materials: [
      {
        src: nowaWiesIceRink2019,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: nowaWiesIceRink2019_2,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
    ],
  },
  {
    name: "Stobierna",
    menuOrder: 9,
    description: {
      PL: "W Stobiernej w 1804 roku urodził się poeta i uczestnik powstania listopadowego Ludwik Nabielak. W 2013 roku, na stulecie szkoły w przysiółku Krzywe, miejscowy zespół szkół przyjął jego imię.",
      EN: "Ludwik Nabielak, a poet who took part in the November Uprising, was born in Stobierna in 1804. In 2013 the school complex in the hamlet of Krzywe took his name to mark the school’s centenary.",
    },
    source: {
      label:
        "R. Bereś, „Trzebownisko – odkrywamy dziedzictwo” (2026, PDF, 62 MB)",
      url: "https://trzebownisko.pl/wp-content/uploads/2026/09/Trzebownisko-Odkrywamy-Dziedzictwo-Wydanie-rozszerzone.pdf#page=144",
    },
    materials: [
      {
        src: stobiernaChurch2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: stobiernasSchool2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: stobiernaSchool2017_2,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: stobiernaSchool2017_3,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
    ],
  },
  {
    name: "Terliczka",
    menuOrder: 6,
    description: {
      PL: "Ponad dachami Terliczki widać wieżę kościoła Matki Bożej Fatimskiej. W 1992 roku opiekę nad nową parafią objęli kapucyni. Trzynaście lat później powstało tu sanktuarium św. Ojca Pio.",
      EN: "The tower of Our Lady of Fatima Church rises above the rooftops of Terliczka. Capuchin friars took charge of the new parish in 1992. Thirteen years later, the shrine of St Padre Pio was established here.",
    },
    source: {
      label: "Diecezja Rzeszowska",
      url: "https://diecezja.rzeszow.pl/parafie/terliczka/",
    },
    materials: [
      {
        src: terliczkaChurch2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: terliczkaFootbridge2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: terliczkaHighwayInterchange2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: terliczkaWaterfall2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: terliczkaWaterfall2017_2,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: terliczkaWaterfall2017_3,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: terliczkaFootbridge2019,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
    ],
  },
  {
    name: "Trzebownisko",
    menuOrder: 1,
    description: {
      PL: "1 sierpnia 1934 roku Trzebownisko zostało siedzibą nowej gminy. Połączyła ona jedenaście samodzielnych dotąd gmin wiejskich. Wśród nich były Miłocin i Staromieście.",
      EN: "On 1 August 1934, Trzebownisko became the seat of a new municipality. It brought together eleven previously independent rural municipalities, including Miłocin and Staromieście.",
    },
    source: {
      label:
        "R. Bereś, „Trzebownisko – odkrywamy dziedzictwo” (2026, PDF, 62 MB)",
      url: "https://trzebownisko.pl/wp-content/uploads/2026/09/Trzebownisko-Odkrywamy-Dziedzictwo-Wydanie-rozszerzone.pdf#page=55",
    },
    materials: [
      {
        src: trzebowniskoChurch2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: trzebowniskoSchool2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: trzebowniskoSchool2017_2,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
    ],
  },
  {
    name: "Wólka Podleśna",
    menuOrder: 5,
    description: {
      PL: "W starszych dokumentach Wólka Podleśna występuje jako Wólka pod Lasem. W urzędowym wykazie z 1968 roku obie nazwy widnieją obok siebie. Przy nazwie wsi podano też przymiotnik „wólecki”.",
      EN: "Older records list Wólka Podleśna as Wólka pod Lasem. The official register from 1968 lists both names side by side, along with the local adjective “wólecki”.",
    },
    source: {
      label: "Monitor Polski, 1968, poz. 34 (PDF)",
      url: "https://eli.gov.pl/api/acts/MP/1968/34/text.pdf#page=2",
    },
    materials: [
      {
        src: wolkaPodlesnaChurch2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: wolkaPodlesnaFootballStadium2017,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
    ],
  },
  {
    name: "Zaczernie",
    menuOrder: 8,
    description: {
      PL: "Pierwsza orkiestra dęta w Zaczerniu powstała w 1910 roku. Druga grała w okresie międzywojennym. W styczniu 1984 roku w remizie spotkało się 18 osób, które dały początek trzeciej orkiestrze.",
      EN: "Zaczernie’s first brass band formed in 1910. A second played between the two world wars. In January 1984, eighteen people met at the fire station to start a third band.",
    },
    source: {
      label: "Gminne Centrum Kultury w Trzebownisku",
      url: "https://gcktrzebownisko.pl/dzialalnosc/zespoly/orkiestra-deta/",
    },
    materials: [
      {
        src: zaczernieSchool2018,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
      {
        src: zaczernieSchool2018_2,
        alt: { PL: "zdjęcie portu lotniczego", EN: "photo of the airport" },
        year: 2017,
        info: {
          PL: "Port lotniczy Rzeszów-Jasionka był pierwszym w Polsce, który wprowadził bezkontaktowe bramki bezpieczeństwa.",
          EN: "Rzeszów-Jasionka Airport was the first in Poland to introduce contactless security gates.",
        },
      },
    ],
  },
];

export default MUNICIPALITY_OF_TRZEBOWNISKO;
