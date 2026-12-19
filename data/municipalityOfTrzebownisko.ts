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
          PL: "Fasada i wieża Kościoła Miłosierdzia Bożego w Łukawcu",
          EN: "The façade and tower of Divine Mercy Church in Łukawiec",
        },
        year: 2017,
        info: {
          PL: "Maria, Stanisław i Jan Paweł II to imiona trzech dzwonów widocznych po lewej stronie fasady. Poświęcono je 22 maja 1981 roku.",
          EN: "The three bells on the left side of the façade are named Maria, Stanisław and Jan Paweł II. They were blessed on 22 May 1981.",
        },
        sources: [
          {
            label: "Parafia Miłosierdzia Bożego w Łukawcu",
            url: "https://lukawiec-mb.pl/historia/",
          },
          {
            label: "Diecezja Rzeszowska",
            url: "https://diecezja.rzeszow.pl/parafie/lukawiec/",
          },
        ],
      },
      {
        src: lukawiecChurch2017_2,
        alt: {
          PL: "Ceglana fasada Kościoła św. Piotra i Pawła w Łukawcu Dolnym",
          EN: "The brick façade of Saints Peter and Paul Church in Łukawiec Dolny",
        },
        year: 2017,
        info: {
          PL: "Mieszkańcy Łukawca Dolnego mieli daleko do kościoła parafialnego w Łące. Gdy w październiku 1985 roku ruszyła budowa kościoła w ich części wsi, sami włączyli się w prace.",
          EN: "Residents of Łukawiec Dolny had a long way to travel to the parish church in Łąka. When work began on a church in their part of the village in October 1985, they helped build it themselves.",
        },
        sources: [
          {
            label: "Parafia św. Apostołów Piotra i Pawła w Łukawcu Dolnym",
            url: "https://parafialukawiecdolny.pl/?page_id=35",
          },
        ],
      },
      {
        src: lukawiecChurch2019,
        alt: {
          PL: "Kościół św. Piotra i Pawła w Łukawcu Dolnym od strony drogi",
          EN: "Saints Peter and Paul Church in Łukawiec Dolny seen from the road",
        },
        year: 2019,
        info: {
          PL: "Przez kilkanaście lat kościół w Łukawcu Dolnym należał do parafii w Łące. 18 sierpnia 2001 roku stał się siedzibą odrębnej parafii.",
          EN: "For over a decade, the church in Łukawiec Dolny was part of Łąka parish. On 18 August 2001, Łukawiec Dolny gained a parish of its own.",
        },
        sources: [
          {
            label: "Parafia św. Apostołów Piotra i Pawła w Łukawcu Dolnym",
            url: "https://parafialukawiecdolny.pl/?page_id=35",
          },
          {
            label: "Diecezja Rzeszowska",
            url: "https://diecezja.rzeszow.pl/parafie/lukawiec-dolny/",
          },
        ],
      },
      {
        src: lukawiecChurch2019_2,
        alt: {
          PL: "Fasada i wieża Kościoła św. Piotra i Pawła w Łukawcu Dolnym",
          EN: "Façade and tower of the Church of Saints Peter and Paul in Łukawiec Dolny",
        },
        year: 2019,
        info: {
          PL: "Jednonawowy kościół w Łukawcu Dolnym przypomina kształtem namiot.",
          EN: "The single-nave church in Łukawiec Dolny is shaped like a tent.",
        },
        sources: [
          {
            label: "Niedziela Rzeszowska",
            url: "https://www.niedziela.pl/artykul/159677/nd/Wies-dwoch-parafii",
          },
        ],
      },
      {
        src: lukawiecBridge2018,
        alt: {
          PL: "Budowa podpór mostu nad Wisłokiem w Łukawcu",
          EN: "Bridge supports under construction on the Wisłok River in Łukawiec",
        },
        year: 2018,
        info: {
          PL: "Na obu brzegach Wisłoka widać, gdzie powstają filary mostu łączącego Łukawiec z Wólką Podleśną. Między nimi zaprojektowano przęsło o rozpiętości 63 m, a po bokach dwa krótsze, po 42 m każde.",
          EN: "The piers of the bridge linking Łukawiec and Wólka Podleśna are taking shape on either bank of the Wisłok. The design calls for a 63-metre span between them, flanked by two 42-metre spans.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · Favore.pl",
            url: "https://przetargi.favore.pl/zamowienia/budowlane,1011/rozwoj-gospodarki-niskoemisyjnej-oraz-poprawa-mobilnosci-mieszkancow-poprzez-usprawnienie,2766618.html",
          },
        ],
      },
      {
        src: lukawiecBridge2018_2,
        alt: {
          PL: "Fundamenty mostu na obu brzegach Wisłoka w Łukawcu widziane z góry",
          EN: "Aerial view of bridge foundations on both banks of the Wisłok in Łukawiec",
        },
        year: 2018,
        info: {
          PL: "Dzięki nowemu mostowi między Łukawcem a Wólką Podleśną w grudniu 2019 roku ruszyła linia autobusowa nr 200. Jej trasa prowadziła przez prawie wszystkie sołectwa gminy.",
          EN: "The new bridge between Łukawiec and Wólka Podleśna made it possible to launch bus route 200 in December 2019. It ran through almost every village in the municipality.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · PDF 153",
            url: "https://trzebownisko.pl/wp-content/uploads/2026/09/Trzebownisko-Odkrywamy-Dziedzictwo-Wydanie-rozszerzone.pdf#page=153",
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
        alt: {
          PL: "Łyżwiarze na oświetlonym lodowisku w Nowej Wsi nocą",
          EN: "Skaters on the floodlit ice rink in Nowa Wieś at night",
        },
        year: 2017,
        info: {
          PL: "W grudniu 2009 roku w Nowej Wsi otwarto pierwszy w gminie Trzebownisko kompleks boisk Orlik. Na jednym z nich urządzono widoczne na zdjęciu lodowisko.",
          EN: "The first Orlik sports complex in the municipality of Trzebownisko opened in Nowa Wieś in December 2009. The rink pictured here was set up on one of its courts.",
        },
        sources: [
          {
            label: "Ośrodek Sportu i Rekreacji w Trzebownisku",
            url: "https://basentrzebownisko.pl/orlik/",
          },
          {
            label: "Nowa Wieś · PDF 115, 123",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Monografi-Nowa-Wies-2013.pdf#page=115",
          },
        ],
      },
      {
        src: nowaWiesIceRink2019_2,
        alt: {
          PL: "Lodowisko między koszami na boisku w Nowej Wsi",
          EN: "Ice rink between the basketball hoops on a court in Nowa Wieś",
        },
        year: 2017,
        info: {
          PL: "Za bandami lodowiska widać dwa kosze. Ślizgawkę urządzono na boisku Orlika w Nowej Wsi, które mierzy 30 × 20 m i służy do gry w koszykówkę i siatkówkę.",
          EN: "Two basketball hoops stand just beyond the boards. The rink was set up on the 30 × 20 m court used for basketball and volleyball at the Orlik sports complex in Nowa Wieś.",
        },
        sources: [
          {
            label: "Ośrodek Sportu i Rekreacji w Trzebownisku",
            url: "https://basentrzebownisko.pl/orlik/",
          },
        ],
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
        alt: {
          PL: "Kościół Niepokalanego Serca NMP w Stobiernej w zimowym słońcu",
          EN: "Church of the Immaculate Heart of Mary in Stobierna in winter sunlight",
        },
        year: 2017,
        info: {
          PL: "Pod modlitwą na fasadzie widnieje rok 1891. Zaledwie rok wcześniej, w Poniedziałek Wielkanocny, spłonął drewniany kościół, który stał w tym samym miejscu.",
          EN: "The prayer on the façade is dated 1891. Just a year earlier, on Easter Monday, the wooden church that stood on this site burned down.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · PDF 31–32",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Gminny-Program-Opieki-nad-Zabytkami-Gminy-Trzebownisko.pdf#page=32",
          },
          {
            label: "Diecezja Rzeszowska",
            url: "https://diecezja.rzeszow.pl/parafie/stobierna/",
          },
        ],
      },
      {
        src: stobiernasSchool2017,
        alt: {
          PL: "Szkoła Podstawowa nr 2 w Stobiernej i boiska za budynkiem",
          EN: "Stobierna Primary School No. 2 and the sports grounds behind it",
        },
        year: 2017,
        info: {
          PL: "W 1913 roku w przysiółku Krzywe powstała jednoklasowa szkoła ludowa, z której wyrosła dzisiejsza „Dwójka”. Pierwsze lekcje odbywały się w prywatnym domu.",
          EN: "Stobierna’s Primary School No. 2 began in 1913 as a school with a single class in the hamlet of Krzywe. The first lessons took place in a private home.",
        },
        sources: [
          {
            label: "Zespół Szkolno-Przedszkolny w Stobiernej",
            url: "https://sp2stobierna.edupage.org/about/",
          },
        ],
      },
      {
        src: stobiernaSchool2017_2,
        alt: {
          PL: "Czerwone dachy i boiska Szkoły Podstawowej nr 2 w Stobiernej",
          EN: "Red roofs and sports grounds at Primary School No. 2 in Stobierna",
        },
        year: 2017,
        info: {
          PL: "Pod szerokim dachem po prawej mieści się pełnowymiarowa sala gimnastyczna. W 2000 roku po rozbudowie szkoły w przysiółku Krzywe uczniowie zyskali też dziewięć sal lekcyjnych i dwie pracownie.",
          EN: "The wide roof on the right covers a full-size gym. In 2000, the expansion of the school in the hamlet of Krzywe also gave pupils nine new classrooms and two specialist teaching rooms.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · PDF 133",
            url: "https://trzebownisko.pl/wp-content/uploads/2026/09/Trzebownisko-Odkrywamy-Dziedzictwo-Wydanie-rozszerzone.pdf#page=133",
          },
        ],
      },
      {
        src: stobiernaSchool2017_3,
        alt: {
          PL: "Szkoła Podstawowa nr 2 w Stobiernej od strony boiska",
          EN: "Stobierna Primary School No. 2 seen from the sports court",
        },
        year: 2017,
        info: {
          PL: "Na asfalcie między koszami widać namalowane przejście dla pieszych. W 2025 roku na tym samym boisku uczniowie ćwiczyli jazdę na rowerach i hulajnogach wśród przenośnych znaków drogowych.",
          EN: "A zebra crossing is painted on the asphalt between the basketball hoops. In 2025, pupils practised riding bikes and scooters on the same court, following portable road signs.",
        },
        sources: [
          {
            label: "Policja Podkarpacka",
            url: "https://podkarpacka.policja.gov.pl/rze/aktualnosci/144216,Otwarcie-mobilnego-placu-manewrowego-w-Stobiernej-z-udzialem-rzeszowskich-policj.html",
          },
        ],
      },
    ],
  },
  {
    name: "Terliczka",
    menuOrder: 6,
    description: {
      PL: "Ponad dachami Terliczki widać wieżę Kościoła Matki Bożej Fatimskiej. W 1992 roku opiekę nad nową parafią objęli kapucyni. Trzynaście lat później powstało tu Sanktuarium św. Ojca Pio.",
      EN: "The tower of Our Lady of Fatima Church rises above the rooftops of Terliczka. Capuchin friars took charge of the new parish in 1992. Thirteen years later, the shrine of St Padre Pio was established here.",
    },
    source: {
      label: "Diecezja Rzeszowska",
      url: "https://diecezja.rzeszow.pl/parafie/terliczka/",
    },
    materials: [
      {
        src: terliczkaChurch2017,
        alt: {
          PL: "Sanktuarium św. Ojca Pio i dzwonnica w Terliczce",
          EN: "The Shrine of St Padre Pio and its bell tower in Terliczka",
        },
        year: 2017,
        info: {
          PL: "Dwa biegi schodów prowadzą do Kościoła Matki Bożej Fatimskiej na piętrze. Na parterze mieści się Kaplica św. Ojca Pio z jego relikwiami.",
          EN: "Two flights of steps lead up to the church dedicated to Our Lady of Fatima. The chapel of St Padre Pio on the ground floor houses his relics.",
        },
        sources: [
          {
            label: "Niedziela Rzeszowska",
            url: "https://rzeszow.niedziela.pl/artykul/157793/nd/Terliczka-%E2%80%93-pierwsza-parafia-nowej-diecezji",
          },
          {
            label: "Gmina Trzebownisko · PDF 132",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Trzebownisko-Odkrywamy-dziedzictwo.pdf#page=132",
          },
        ],
      },
      {
        src: terliczkaFootbridge2017,
        alt: {
          PL: "Wisząca kładka nad Wisłokiem w Terliczce widziana z boku",
          EN: "Side view of the suspension footbridge over the Wisłok in Terliczka",
        },
        year: 2017,
        info: {
          PL: "Kładka nad Wisłokiem w Terliczce powstała w latach 60. XX wieku. Przed II wojną światową w tym miejscu kursował prom linowy.",
          EN: "The footbridge over the Wisłok in Terliczka was built in the 1960s. Before the Second World War, a cable ferry carried people across the river here.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · PDF 109",
            url: "https://trzebownisko.pl/wp-content/uploads/2026/09/Trzebownisko-Odkrywamy-Dziedzictwo-Wydanie-rozszerzone.pdf#page=109",
          },
          {
            label: "Gmina Trzebownisko · PDF 42",
            url: "https://trzebownisko.pl/wp-content/uploads/2026/09/Trzebownisko-Odkrywamy-Dziedzictwo-Wydanie-rozszerzone.pdf#page=42",
          },
        ],
      },
      {
        src: terliczkaHighwayInterchange2017,
        alt: {
          PL: "Pętle węzła Rzeszów Wschód koło Terliczki",
          EN: "Loop ramps at the Rzeszów Wschód interchange near Terliczka",
        },
        year: 2017,
        info: {
          PL: "Węzeł łączący A4, S19 i DK97 ma układ zwany „podwójną trąbką”. Jedną pętlę widać na pierwszym planie, drugą w głębi po prawej.",
          EN: "The A4, S19 and DK97 meet at a double trumpet interchange. One loop fills the foreground, and the other is visible in the distance on the right.",
        },
        sources: [
          {
            label: "Generalna Dyrekcja Dróg Krajowych i Autostrad",
            url: "https://www.gov.pl/web/gddkia/a4-rzeszow-polnoc---rzeszow-wschod",
          },
          {
            label: "GDDKiA, Oddział w Rzeszowie",
            url: "https://www.gov.pl/web/gddkia-rzeszow/uwaga-kierowcy-czasowe-zamkniecie-dk9-w-m-rudna-mala",
          },
        ],
      },
      {
        src: terliczkaWaterfall2017,
        alt: {
          PL: "Piana u stóp przelewu zbiornika Terliczka, widok z góry",
          EN: "Foam at the foot of the spillway at Terliczka Reservoir, seen from above",
        },
        year: 2017,
        info: {
          PL: "Tędy ze zbiornika Terliczka odpływa nadmiar wody. Około 150 metrów dalej Mrowla, zwana też Czarną, wpada do Wisłoka.",
          EN: "Excess water flows out of Terliczka Reservoir here. About 150 metres downstream, the Mrowla, also known as the Czarna, joins the Wisłok.",
        },
        sources: [
          {
            label: "BIP Miasta Rzeszowa · PDF 138",
            url: "https://bip.erzeszow.pl/static/img/k02/FP/ROF/StaryBIP%20do%20przeniesienia/wody%2030%2007%202015/Studium%20programowo-przestrzenne%20w%20zakresie%20odprowadzania%20w%C3%B3d%20opadowych%20ROF_30_07_2017_cz.1.pdf#page=138",
          },
          {
            label: "Gmina Trzebownisko · PDF 22",
            url: "https://trzebownisko.pl/wp-content/uploads/2025/12/PROJEKT-PROGNOZY-ODDZIALYWANIA-NA-SRODOWISKO.pdf#page=22",
          },
        ],
      },
      {
        src: terliczkaWaterfall2017_2,
        alt: {
          PL: "Przelew zapory zbiornika Terliczka widziany od strony odpływu",
          EN: "The spillway at Terliczka Reservoir seen from downstream",
        },
        year: 2017,
        info: {
          PL: "Zapora czołowa zbiornika Terliczka ma trzy metry wysokości. Między betonowymi ścianami przelewu woda spływa szeroką, równą kurtyną.",
          EN: "The dam at Terliczka Reservoir is three metres high. Water falls in a broad, even curtain between the concrete walls of the spillway.",
        },
        sources: [
          {
            label: "BIP Miasta Rzeszowa · PDF 138",
            url: "https://bip.erzeszow.pl/static/img/k02/FP/ROF/StaryBIP%20do%20przeniesienia/wody%2030%2007%202015/Studium%20programowo-przestrzenne%20w%20zakresie%20odprowadzania%20w%C3%B3d%20opadowych%20ROF_30_07_2017_cz.1.pdf#page=138",
          },
        ],
      },
      {
        src: terliczkaWaterfall2017_3,
        alt: {
          PL: "Zbiornik Terliczka widziany znad przelewu zapory",
          EN: "Terliczka Reservoir seen from above the spillway",
        },
        year: 2017,
        info: {
          PL: "Zbiornik Terliczka zajmuje niespełna cztery hektary i może pomieścić około 76 milionów litrów wody.",
          EN: "Terliczka Reservoir covers just under four hectares and can hold about 76 million litres of water.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · PDF 72",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Program-Ochrony-Srodowiska-na-lata-2024-2027-dla-Gminy-Trzebownisko-z-perspektywa-na-lata-2028-2031.pdf#page=72",
          },
          {
            label: "BIP Miasta Rzeszowa · PDF 138",
            url: "https://bip.erzeszow.pl/static/img/k02/FP/ROF/StaryBIP%20do%20przeniesienia/wody%2030%2007%202015/Studium%20programowo-przestrzenne%20w%20zakresie%20odprowadzania%20w%C3%B3d%20opadowych%20ROF_30_07_2017_cz.1.pdf#page=138",
          },
        ],
      },
      {
        src: terliczkaFootbridge2019,
        alt: {
          PL: "Kładka nad Wisłokiem w Terliczce widziana pionowo z góry",
          EN: "The footbridge over the Wisłok in Terliczka seen from directly above",
        },
        year: 2017,
        info: {
          PL: "Podczas powodzi w maju 2010 roku Wisłok sięgnął pomostu kładki w Terliczce. Na zdjęciu lotniczym z tamtych dni przebieg zalanych brzegów można rozpoznać po koronach drzew.",
          EN: "During the May 2010 flood, the Wisłok rose to the deck of the Terliczka footbridge. In an aerial photograph from the flood, the treetops trace the submerged riverbanks.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · PDF 379",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Trzebownisko-Odkrywamy-dziedzictwo.pdf#page=379",
          },
        ],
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
        alt: {
          PL: "Fasada i wieża Kościoła św. Wojciecha w Trzebownisku",
          EN: "Façade and tower of St Adalbert’s Church in Trzebownisko",
        },
        year: 2017,
        info: {
          PL: "W listopadzie 1969 roku w Trzebownisku poświęcono trzy dzwony o imionach Wojciech, Maria i Jan. Podczas rozbudowy kościoła przeniesiono je do wieży nad głównym wejściem.",
          EN: "In November 1969, three bells named Wojciech, Maria and Jan were blessed in Trzebownisko. When the church was extended, the bells were moved to the tower above the main entrance.",
        },
        sources: [
          {
            label: "Trzebownisko ma 600 lat · PDF 125",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Monografia-Trzebownisko-ma-600-lat.pdf#page=125",
          },
          {
            label: "Trzebownisko ma 600 lat · PDF 131",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Monografia-Trzebownisko-ma-600-lat.pdf#page=131",
          },
        ],
      },
      {
        src: trzebowniskoSchool2017,
        alt: {
          PL: "Fasada i dziedziniec szkoły podstawowej w Trzebownisku",
          EN: "The façade and courtyard of Trzebownisko Primary School",
        },
        year: 2017,
        info: {
          PL: "Świetlica szkolna w Trzebownisku, otwarta w 1949 roku, raz w miesiącu zamieniała się w kino. Z Rzeszowa przyjeżdżała ekipa, która wyświetlała dzieciom filmy.",
          EN: "The school’s common room opened in 1949 and doubled as a cinema once a month. A team from Rzeszów came to Trzebownisko to screen films for the children.",
        },
        sources: [
          {
            label: "Trzebownisko ma 600 lat · PDF 108",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Monografia-Trzebownisko-ma-600-lat.pdf#page=108",
          },
        ],
      },
      {
        src: trzebowniskoSchool2017_2,
        alt: {
          PL: "Dwa korty tenisowe przed szkołą w Trzebownisku",
          EN: "Two tennis courts in front of the school in Trzebownisko",
        },
        year: 2017,
        info: {
          PL: "Już w 2013 roku gimnazjaliści z Trzebowniska mieli do dyspozycji zestaw do nauki robotyki. Na parterze tego samego budynku mieściło się publiczne przedszkole.",
          EN: "By 2013, students at Trzebownisko’s lower secondary school already had a robotics kit for their classes. A public preschool occupied the ground floor of the same building.",
        },
        sources: [
          {
            label: "Trzebownisko ma 600 lat · PDF 110",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Monografia-Trzebownisko-ma-600-lat.pdf#page=110",
          },
        ],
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
        alt: {
          PL: "Fasada i wieża Kościoła św. Jadwigi Królowej w Wólce Podleśnej",
          EN: "Façade and tower of the Church of St Jadwiga the Queen in Wólka Podleśna",
        },
        year: 2017,
        info: {
          PL: "Zimą na przełomie 1982 i 1983 roku w nowym kościele w Wólce Podleśnej odprawiano już msze, choć budynek nie miał jeszcze okien. Przed przeciągami chroniła wiernych folia rozpięta w otworach okiennych.",
          EN: "Mass was already being celebrated in the new church in Wólka Podleśna in the winter of 1982–83, before the windows were installed. Plastic sheeting stretched across the openings kept out the draughts.",
        },
        sources: [
          {
            label: "Parafia św. Jadwigi Królowej w Wólce Podleśnej",
            url: "https://parafia-jadwiga.pl/historia-parafii/2/",
          },
        ],
      },
      {
        src: wolkaPodlesnaFootballStadium2017,
        alt: {
          PL: "Pawilon LKS Leśna i boiska w Wólce Podleśnej z lotu ptaka",
          EN: "Aerial view of the LKS Leśna clubhouse and pitches in Wólka Podleśna",
        },
        year: 2017,
        info: {
          PL: "W lipcu 2017 roku piłkarze Leśnej uczcili otwarcie nowego pawilonu zwycięstwem na własnym boisku. W finale Pucharu Wójta Gminy Trzebownisko pokonali drużynę z Jasionki.",
          EN: "In July 2017, Leśna celebrated the opening of their new clubhouse with a home win. They beat Jasionka in the final of the Trzebownisko Mayor’s Cup.",
        },
        sources: [
          {
            label: "Przygoda z piłką · PDF 26, 43",
            url: "https://trzebownisko.pl/wp-content/uploads/2026/11/Przygoda-z-pilka-e-publikacja.pdf#page=26",
          },
        ],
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
        alt: {
          PL: "Szkoła w Zaczerniu z dziedzińcem i bieżnią w tle",
          EN: "The school in Zaczernie with its courtyard and running track beyond",
        },
        year: 2017,
        info: {
          PL: "Już w 1623 roku w Zaczerniu działała szkoła parafialna. Widoczny na zdjęciu budynek z czerwonym dachem otwarto w 1996 roku.",
          EN: "Zaczernie had a parish school as early as 1623. The red-roofed school building in the photo opened in 1996.",
        },
        sources: [
          {
            label: "Rocznik Kolbuszowski",
            url: "https://rocznikkolbuszowski.pl/?p=3140",
          },
          {
            label: "Gmina Trzebownisko · PDF 44",
            url: "https://trzebownisko.pl/wp-content/uploads/2024/12/Gminny-Program-Opieki-nad-Zabytkami-Gminy-Trzebownisko.pdf#page=44",
          },
        ],
      },
      {
        src: zaczernieSchool2018_2,
        alt: {
          PL: "Czterotorowa bieżnia i boiska przy szkole w Zaczerniu z lotu ptaka",
          EN: "Aerial view of the four-lane track and sports courts at Zaczernie school",
        },
        year: 2017,
        info: {
          PL: "Od strony domów tory sięgają poza oba łuki bieżni. W projekcie przewidziano 200 metrów na jedno okrążenie i 100 metrów na prostej.",
          EN: "On the side nearest the houses, the lanes extend beyond both bends. The design called for a 200-metre lap and a 100-metre straight.",
        },
        sources: [
          {
            label: "Gmina Trzebownisko · OnePlace",
            url: "https://oneplace.marketplanet.pl/en/zapytania-ofertowe-przetargi/-/rfp/view/386290/budowa-boiska-szkolnego-boisko-wewnatrz-biezni-bieznia-okrezna-4-torowa-dl-200m-rzutnia-do-pchniecia-kula-bieznia-prosta-o",
          },
        ],
      },
    ],
  },
];

export default MUNICIPALITY_OF_TRZEBOWNISKO;
