import type { Localized } from "./language";
import type { Photo } from "./photos";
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
  materials: readonly Photo[];
};

const MUNICIPALITY_OF_TRZEBOWNISKO: readonly MunicipalityLocation[] = [
  {
    name: "Jasionka",
    menuOrder: 4,
    description: {
      PL: `Jasionka to wieś położona ok. 10 km na północ od Rzeszowa, przy drodze wojewódzkiej nr 878, blisko drogi ekspresowej S19. Według danych z 2021, zamieszkuje ją 2 831 osób, z lekką przewagą kobiet (50,4%) nad mężczyznami (49,6%). Wieś jest dobrze rozwinięta pod względem infrastruktury i aktywności lokalnej. Znajduje się tu parafia św. Stanisława Kostki, szkoła podstawowa, koło gospodyń wiejskich, jednostka Ochotniczej Straży Pożarnej, a także bank, poczta, apteka i ośrodek zdrowia. Znajdziemy tu również stadion sportowy, a także port lotniczy Rzeszów-Jasionka oraz szkolne lotnisko Ośrodka Kształcenia Lotniczego Politechniki Rzeszowskiej.`,
      EN: `Jasionka is a village located about 10 km north of Rzeszów, by the provincial road no. 878, close to the S19 expressway. According to data from 2021, it is inhabited by 2,831 people, with a slight majority of women (50.4%) over men (49.6%). The village is well-developed in terms of infrastructure and local activity. There is the parish of St. Stanislaus Kostka, a primary school, a rural housewives' circle, a Volunteer Fire Brigade unit, as well as a bank, post office, pharmacy, and health center. There is also a sports stadium, the Rzeszów-Jasionka airport, and the school airport of the Rzeszów University of Technology's Aviation Training Center.`,
    },
    materials: [
      {
        src: jasionkaAirport2018,
        alt: { PL: "Port Lotniczy", EN: "Airport" },
        year: 2018,
        info: {
          PL: `25 marca 2022 r., prezydent USA, Joe Biden, przyleciał do Polski, lądując na lotnisku w Jasionce. Celem jego wizyty było pogłębienie relacji między Polską a Stanami Zjednoczonymi oraz omówienie kwestii bezpieczeństwa i współpracy militarnej, z naciskiem na wsparcie dla Ukrainy. Biden spotkał się z żołnierzami z 82. Dywizji Powietrznodesantowej. Prezydenta USA powitał prezydent Polski, Andrzej Duda.`,
          EN: `On March 25, 2022, the President of the USA, Joe Biden, arrived in Poland, landing at the Jasionka airport. The purpose of his visit was to deepen the relations between Poland and the United States and to discuss security issues and military cooperation, with an emphasis on support for Ukraine. Biden met with soldiers from the 82nd Airborne Division. The President of the USA was welcomed by the President of Poland, Andrzej Duda.          `,
        },
        sources: [
          {
            label: "Dzieje.pl",
            url: "https://dzieje.pl/wiadomosci/prezydent-usa-joe-biden-przybyl-do-polski",
          },
        ],
      },
      {
        src: jasionkaAirport2018_2,
        alt: { PL: "Port Lotniczy", EN: "Airport" },
        year: 2018,
        info: {
          PL: `Papież Jan Paweł II odwiedził lotnisko w Jasionce 2 czerwca 1991 roku podczas swojej podróży do Polski. Ta wizyta była częścią jego pielgrzymki, której głównym przesłaniem było "Bogu dziękujcie, Ducha nie gaście". Spotkanie to miało miejsce w ważnym momencie dla Polski, kiedy kraj przygotowywał się do pierwszych w pełni wolnych wyborów parlamentarnych zaplanowanych na październik tego roku. Był to czas, gdy polski krajobraz polityczny przechodził głębokie zmiany, odchodząc od podziału na obóz postkomunistyczny i solidarnościowy, w kierunku nowego podziału politycznego na lewicę, liberałów i konserwatystów.`,
          EN: `Pope John Paul II visited the airport in Jasionka on June 2, 1991, during his trip to Poland. This visit was part of his pilgrimage, whose main message was "Give thanks to God, do not extinguish the Spirit." This meeting took place at an important moment for Poland, as the country was preparing for the first fully free parliamentary elections scheduled for October of that year. It was a time when the Polish political landscape was undergoing profound changes, moving away from the division into the post-communist and Solidarity camps, towards a new political division into the left, liberals, and conservatives.`,
        },
        sources: [
          {
            label: "jp2online.pl",
            url: "https://jp2online.pl/en/publication/czwarta-pielgrzymka-jana-pawla-ii-do-polski-1991-rok-fundamenty-dla-nowego-panstwa-;UHVibGljYXRpb246MTEw",
          },
        ],
      },
      {
        src: jasionkaAirport2018_3,
        alt: {
          PL: `Centrum Wystawienniczo - Kongresowe`,
          EN: "Exhibition and Congress Center",
        },
        year: 2018,
        info: {
          PL: `Centrum zostało uroczyście otwarte dnia 23 czerwca 2016 roku. Zostało stworzone z zamysłem organizowania prestiżowych wydarzeń, targów, wystaw i konferencji, które odbywają się w regionie. Ten obiekt może się pochwalić ponad 16 tysiącami metrów kwadratowych przestrzeni wystawienniczej, imponującą salą kongresową na 872 osoby, dwoma salami konferencyjnymi oraz dziesięcioma mniejszymi salami zdolnymi pomieścić od 20 do 60 osób każda. Co więcej, dysponuje on również salą restauracyjną i bankietową, a także przestronnym parkingiem na ponad 600 miejsc.`,
          EN: `The center was ceremonially opened on June 23, 2016. It was created with the intention of organizing prestigious events, fairs, exhibitions, and conferences that take place in the region. This facility boasts over 16,000 square meters of exhibition space, an impressive congress hall for 872 people, two conference rooms, and ten smaller rooms capable of accommodating from 20 to 60 people each. Moreover, it also has a dining and banquet hall, as well as a spacious parking lot for over 600 spaces.`,
        },
        sources: [
          {
            label: "g2aarena.pl",
            url: "https://g2aarena.pl/g2a-arena/?_gl=1*1uuhnrs*_up*MQ..&gclid=Cj0KCQjwiMmwBhDmARIsABeQ7xT9oBCdBZPNWAh3H3xdY_yrghGrgYnvbc3B3tAil2kSgAudQKFhpdoaAjsMEALw_wcB",
          },
        ],
      },
      {
        src: jasionkaAirport2018_4,
        alt: {
          PL: `Centrum Wystawienniczo - Kongresowe`,
          EN: "Exhibition and Congress Center",
        },
        year: 2018,
        info: {
          PL: `Podczas wybuchu konfliktu na Ukrainie w 2022 roku armia amerykańska, na początku, zakwaterowała swoich żołnierzy w Centrum Wystawienniczo-Kongresowym G2A Arena. Właśnie tam odbyło się spotkanie żołnierzy prezydenta Stanów Zjednoczonych, Joe Bidena.`,
          EN: `During the outbreak of the conflict in Ukraine in 2022, the US military initially quartered its soldiers in the G2A Arena Exhibition and Congress Center. It was there that the meeting of the soldiers of the President of the United States, Joe Biden, took place.`,
        },
        sources: [
          {
            label: "rzeszow.wyborcza.pl",
            url: "https://rzeszow.wyborcza.pl/rzeszow/7,34962,29477222,amerykanscy-zolnierze-w-jasionce-jak-dlugo-tu-zostana-deweloperzy.html",
          },
        ],
      },
      {
        src: jasionkaChurch2017,
        alt: {
          PL: "Parafia św. Stanisława Kostki",
          EN: "St. Stanislaus Kostka Parish",
        },
        year: 2017,
        info: {
          PL: `W 2016 roku parafia św. Stanisława Kostki w Jasionce obchodziła 50. rocznicę, od kiedy została erygowana 11 czerwca 1966 roku. Historia wiary w tej okolicy ma korzenie sięgające państwa Wiślan i Rusi Kijowskiej, z przemianą z prawosławia na katolicyzm po podbojach Kazimierza Wielkiego w XIV wieku. Rozwój osadnictwa, wsparty przez przybyłych z Mazur i utworzenie parafii na Staromieściu przez Jana Paszko w 1356 roku, kształtował strukturę kościelną obszaru. Wraz z upływem czasu, w tym zmianą koryta Wisłoka, doszło do erygowania nowych parafii, w tym samodzielnej parafii w Stobiernej w 1789 roku, która pokrywała obszary oddzielone od Łąki. Podział ten utrzymywał się aż do 1966 roku.`,
          EN: `In 2016, the parish of St. Stanislaus Kostka in Jasionka celebrated its 50th anniversary since it was established on June 11, 1966. The history of faith in this area has roots reaching back to the state of the Vistulans and Kievan Rus, with a transformation from Orthodoxy to Catholicism after the conquests of Casimir the Great in the 14th century. The development of settlements, supported by arrivals from Masuria and the establishment of a parish in Staromieście by Jan Paszko in 1356, shaped the church structure of the area. Over time, including the change of the Wisłok riverbed, new parishes were established, including a separate parish in Stobierna in 1789, which covered areas separated from Łąka. This division persisted until 1966.`,
        },
        sources: [
          {
            label:
              "Bereś, R., Mierzwa, J., Ożóg, A., Sworszt, J., Zdeb, M., & Drąg, E. (2015). Jasionka przez wieki. Stowarzyszenie Przyjaciół Podkarpackiej Rodziny Szkół im. Jana Pawła II, s. 72",
            url: "https://trzebownisko.pl/FCK/JASIONKA_monografia_PDF.pdf",
          },
        ],
      },
      {
        src: jasionkaChurch2017_2,
        alt: {
          PL: "Parafia św. Stanisława Kostki",
          EN: "St. Stanislaus Kostka Parish",
        },
        year: 2017,
        info: {
          PL: `W 1966 roku, ze względu na rosnącą liczbę parafian uczestniczących w mszach, mała kaplica prowadzona przez siostry służebniczki została przez biskupa Ignacego Tokarczuka przemianowana na kościół parafialny. Aby zapewnić miejsce dla większej liczby osób, już w 1960 roku podjęto decyzję o rozbudowie kaplicy poprzez wyburzenie północnej ściany jednego z pomieszczeń. W 1973 roku przeprowadzono dalsze prace, adaptując dawną przybudówkę, używaną niegdyś jako magazyn mąki, na dodatkową kaplicę dla wiernych.`,
          EN: `In 1966, due to the increasing number of parishioners attending masses, a small chapel run by the Sister Servants was renamed by B ishop Ignacy Tokarczuk as a parish church. To accommodate more people, a decision was already made in 1960 to expand the chapel by demolishing the north wall of one of the rooms. In 1973, further work was carried out, adapting a former annex, once used as a flour warehouse, into an additional chapel for the faithful.`,
        },
        sources: [
          {
            label:
              "Bereś, R., Mierzwa, J., Ożóg, A., Sworszt, J., Zdeb, M., & Drąg, E. (2015). Jasionka przez wieki. Stowarzyszenie Przyjaciół Podkarpackiej Rodziny Szkół im. Jana Pawła II, s. 75",
            url: "https://trzebownisko.pl/FCK/JASIONKA_monografia_PDF.pdf",
          },
        ],
      },
    ],
  },
  {
    name: "Łąka",
    menuOrder: 2,
    description: {
      PL: `Historia Łąki sięga XIV wieku, kiedy to wieś należała do dóbr królewskich. W ciągu wieków wieś wielokrotnie zmieniała właścicieli, przechodząc z rąk rodziny Rzeszowskich przez Pileckich aż po Lubomirskich i Sanguszków. Wiek XVIII i XIX przyniósł zmiany właścicielskie i rozwój architektoniczny, w tym budowę pałaców i kościołów, które do dziś stanowią ważne zabytki. Współcześnie wieś Łąka nie tylko pielęgnuje swoje dziedzictwo historyczne i kulturalne, ale także stawia na rozwój społeczności lokalnej. Funkcjonują tam liczne stowarzyszenia, w tym Ochotnicza Straż Pożarna, Ludowy Klub Sportowy oraz stowarzyszenie „Wszyscy Razem”, które organizują różnorodne wydarzenia integrujące mieszkańców. Według Narodowego Spisu Powszechnego Ludności i Mieszkań z 2021 roku liczba ludności we wsi Łąka to 2 018, z czego 52,2% mieszkańców stanowią kobiety, a 47,8% ludności to mężczyźni.`,
      EN: `The history of Łąka dates back to the 14th century when the village belonged to the royal estates. Over the centuries, the village changed owners multiple times, passing from the Rzeszowski family through the Pilecki family to the Lubomirski and Sanguszko families. The 18th and 19th centuries brought ownership changes and architectural development, including the construction of palaces and churches, which remain important monuments today. Nowadays, the village of Łąka not only preserves its historical and cultural heritage but also focuses on the development of the local community. There are numerous associations operating there, including the Volunteer Fire Brigade, the People's Sports Club, and the „Wszyscy razem" association, which organizes various events integrating residents. According to the 2021 National Census of Population and Housing, the population of the village of Łąka is 2,018, with 52.2% of the population being women and 47.8% men.`,
    },
    materials: [
      {
        src: lakaChurch2017,
        alt: { PL: "Parafia św. Onufrego", EN: "Parish of St. Onuphrius" },
        year: 2017,
        info: {
          PL: `Kościół św. Onufrego w Łące to parafia rzymskokatolicka zlokalizowana w diecezji rzeszowskiej, w dekanacie Rzeszów Północ. Erygowana w 1409 roku z fundacji Jana Feliksa Rzeszowskiego, parafia ta początkowo obejmowała większe terytorium, w tym miejscowości takie jak Sokołów Małopolski i Stobierna. Obecnie terytorium parafii obejmuje jedynie Łąkę.`,
          EN: `The Church of St. Onuphrius in Łąka is a Roman Catholic parish located in the Diocese of Rzeszów, in the Rzeszów North deanery. Established in 1409 by the foundation of Jan Feliks Rzeszowski, this parish originally covered a larger territory, including towns such as Sokołów Małopolski and Stobierna. Currently, the parish territory encompasses only Łąka.`,
        },
        sources: [
          {
            label: `wikiwand.com`,
            url: `https://www.wikiwand.com/pl/Parafia_%C5%9Bw._Onufrego_w_%C5%81%C4%85ce`,
          },
        ],
      },
      {
        src: lakaChurch2017_2,
        alt: { PL: "Parafia św. Onufrego", EN: "Parish of St. Onuphrius" },
        year: 2017,
        info: {
          PL: `Parafia w Łące została założona w 1409 roku, kiedy zbudowano pierwszy drewniany kościół, który przetrwał niemal 300 lat. Następnie zastąpiono go mniejszą kaplicą, która była stopniowo rozbudowywana. Obecny kościół, zbudowany w pierwszej połowie XVIII wieku, ma barokowe cechy. Budynek posiada wydzielone prezbiterium i prosty dach dwuspadowy. Zewnętrzne elewacje są skromnie zdobione, ale wnętrze jest bogato wyposażone i dekorowane, z zielono-złotym ołtarzem głównym i bocznymi ołtarzami, które współgrają kolorystycznie z amboną i chrzcielnicą.`,
          EN: `The parish in Łąka was established in 1409, when the first wooden church was built, which survived almost 300 years. It was then replaced by a smaller chapel, which was gradually expanded. The current church, built in the first half of the 18th century, has Baroque features. The building has a separate chancel and a simple gable roof. The external facades are modestly decorated, but the interior is richly equipped and decorated, with a green-gold main altar and side altars that match in color with the pulpit and baptismal font.`,
        },
        sources: [
          {
            label: `rowerowaprzygoda.podkarpackie.eu`,
            url: `https://rowerowaprzygoda.podkarpackie.eu/krainy/rzeszow-miasto-i-region/atrakcje/kosciol-rzymskokatolicki-pw-sw-onufrego-pustelnika-w-lace`,
          },
        ],
      },
      {
        src: lakaChurch2017_3,
        alt: { PL: "Parafia św. Onufrego", EN: "Parish of St. Onuphrius" },
        year: 2017,
        info: {
          PL: `W kościele znajduje się pięć bocznych ołtarzy oraz główny ołtarz, gdzie centralne miejsce zajmuje obraz olejny św. Onufrego, patrona parafii, fundacji rodziny Sanguszko. Święty Onufry, przedstawiany jako pustelnik i syn perskiego księcia, jest postacią o dużym znaczeniu dla lokalnej społeczności, która szczególnie celebruje jego kult podczas uroczystości odpustowych 12 czerwca każdego roku.`,
          EN: `In the church, there are five side altars and a main altar, where the central place is occupied by the oil painting of St. Onuphrius, the patron saint of the parish, founded by the Sanguszko family. Saint Onuphrius, depicted as a hermit and the son of a Persian prince, is a figure of great significance to the local community, which especially celebrates his cult during the feast day celebrations on June 12th each year.`,
        },
        sources: [
          {
            label: `parafialaka.pl`,
            url: `https://parafialaka.pl/historia`,
          },
        ],
      },
      {
        src: church2019,
        alt: { PL: "Parafia św. Onufrego", EN: "Parish of St. Onuphrius" },
        year: 2019,
        info: {
          PL: `Parafia odgrywa aktywną rolę w życiu społeczności, oferując programy dla różnych grup, takich jak Katolickie Stowarzyszenie Młodzieży czy Róże Różańcowe, a także prowadzi Dom Opieki Społecznej, zainicjowany przez Siostry Opatrzności Bożej, który ma długą historię pomocy potrzebującym.`,
          EN: `The parish plays an active role in the community life, offering programs for various groups such as the Catholic Youth Association or the Rosary Societies, and also runs a Social Care Home, initiated by the Sisters of Divine Providence, which has a long history of helping those in need.`,
        },
        sources: [
          {
            label: `parafialaka.pl`,
            url: `https://parafialaka.pl/historia`,
          },
        ],
      },
      {
        src: church2019_2,
        alt: { PL: "Parafia św. Onufrego", EN: "Parish of St. Onuphrius" },
        year: 2019,
        info: {
          PL: `Obecny kościół został ukończony w 1742 roku przez księcia Pawła Karola Sanguszko, a jego konsekracja odbyła się w 1748 roku za sprawą biskupa Wacława Hieronima Sierakowskiego.`,
          EN: `The current church was completed in 1742 by Prince Paweł Karol Sanguszko, and its consecration took place in 1748 through the efforts of Bishop Wacław Hieronim Sierakowski.`,
        },
        sources: [
          {
            label: `wikiwand.com`,
            url: `https://www.wikiwand.com/pl/Parafia_%C5%9Bw._Onufrego_w_%C5%81%C4%85ce`,
          },
        ],
      },
      {
        src: nursingHome2017,
        alt: {
          PL: "Dom Pomocy Społecznej dla Dzieci",
          EN: "Care Home for Children",
        },
        year: 2017,
        info: {
          PL: `Dom Pomocy Społecznej dla Dzieci w Łące jest zarządzany przez Zgromadzenie Sióstr Opatrzności Bożej. Obiekt ten, zlokalizowany w historycznym pałacu hrabiego Alfreda Potockiego, przyciąga uwagę swoim zabytkowym charakterem. W obrębie posesji znajduje się także figura św. Jana Nepomucena z XVIII wieku. Placówka działa od 1954 roku i zapewnia opiekę 85 dziewczynkom z niepełnosprawnościami intelektualnymi. W pałacu zainstalowano windę, co ułatwia poruszanie się osobom o ograniczonej sprawności ruchowej.`,
          EN: `The Residential Home for Children in Łąka is managed by the Congregation of the Sisters of Divine Providence. This facility, located in the historic palace of Count Alfred Potocki, draws attention with its historical character. There is also a statue of St. John of Nepomuk from the 18th century on the premises. The institution has been operating since 1954 and provides care for 85 girls with intellectual disabilities. An elevator has been installed in the palace, which facilitates the movement of people with limited mobility.`,
        },
        sources: [
          {
            label: `pcpr.powiat.rzeszowski.pl`,
            url: `https://pcpr.powiat.rzeszowski.pl/dps-w-lace/`,
          },
        ],
      },
      {
        src: nursingHome2017_2,
        alt: {
          PL: "Dom Pomocy Społecznej dla Dzieci",
          EN: "Care Home for Children",
        },
        year: 2017,
        info: {
          PL: `W domu realizowane są zadania opiekuńcze, wychowawcze, dydaktyczne, kompensacyjne i terapeutyczne. Pracownicy domu, w tym siostry zakonne i osoby świeckie, tworzą atmosferę akceptacji i miłości. W 1984 roku w placówce utworzono filię Zespołu Szkół Specjalnych z Rzeszowa, w ramach której działała Szkoła Życia i klasa przysposabiająca do zawodu krawiec-tkacz.`,
          EN: `Care, educational, compensatory, and therapeutic tasks are carried out at home. The staff of the house, including nuns and laypeople, create an atmosphere of acceptance and love. In 1984, a branch of the Special Schools Complex from Rzeszów was established in the facility, within which a School of Life operated and a class preparing for the profession of tailor-weaver.`,
        },
        sources: [
          {
            label: `dps-laka.pl`,
            url: `http://www.dps-laka.pl/?c=mdTresc-cmPokaz-761`,
          },
        ],
      },
      {
        src: oldGranary2017,
        alt: { PL: "Stary Spichlerz", EN: "Old Granary" },
        year: 2017,
        info: {
          PL: `Odnowiony spichlerz zyskał nowe życie jako przestrzeń służąca lokalnej społeczności oraz turystom. Fotografia, którą Państwo widzą, przedstawia jeszcze jego dawny wygląd. Teraz, dzięki odrestaurowaniu, można udać się na wirtualny spacer, by zobaczyć, jak starannie przekształcono to miejsce w nowoczesne centrum, które jednocześnie zachowało swój historyczny charakter. Obecnie budynek nosi miano Centrum Kultury i Sztuki w Łące.`,
          EN: `The renovated granary has gained a new life as a space serving the local community and tourists. The photograph you see still depicts its former appearance. Now, thanks to restoration, you can take a virtual tour to see how carefully this place has been transformed into a modern center, while still retaining its historical character. Currently, the building is known as the Culture and Art Center in Łąka.`,
        },
        sources: [
          {
            label: `trzebownisko.pl`,
            url: `https://trzebownisko.pl/?c=mdAktualnosci-cmPokazTresc-413-3168`,
          },
        ],
      },
      {
        src: oldGranary2017_2,
        alt: { PL: "Stary Spichlerz", EN: "Old Granary" },
        year: 2017,
        info: {
          PL: `Spichlerz został wybudowany w XVIII wieku przez książąt Sanguszków, przez wieki służył jako magazyn na plony i sprzęt rolniczy. Niestety, wielki pożar w 1878 roku znacząco go uszkodził. Po II wojnie światowej, w wyniku reformy rolnej z 1944 roku, majątek przeszedł w ręce miejscowych chłopów, a następnie, w 1953 roku, budynek spichlerza został przejęty przez Spółdzielnię Produkcyjną „Zwycięstwo”. Mimo prób konserwacji budynek ostatecznie popadł w ruinę i w 1968 roku został objęty ścisłą ochroną konserwatorską.`,
          EN: `The granary was built in the 18th century by the Sanguszko princes, and for centuries it served as a storage for crops and agricultural equipment. Unfortunately, a great fire in 1878 significantly damaged it. After World War II, as a result of the agricultural reform of 1944, the property was transferred to the hands of local peasants, and then, in 1953, the granary building was taken over by the „Zwycięstwo” Production Cooperative. Despite conservation efforts, the building eventually fell into ruin and in 1968 it was placed under strict conservation protection.`,
        },
        sources: [
          {
            label: `ckislaka.pl`,
            url: `https://ckislaka.pl/o-nas/historia`,
          },
        ],
      },
      {
        src: oldGranary2017_3,
        alt: { PL: "Stary Spichlerz", EN: "Old Granary" },
        year: 2017,
        info: {
          PL: `Spichlerz od wieków służył do przechowywania plonów pochodzących z dziedzicznego majątku. Przede wszystkim przemiału zboża, ale również jarzyn i owoców. Obiekt został zbudowany z solidnych, ceglanych murów. Posiadał parter oraz strych, który przykrywał dwuspadowy dach, pokryty dachówką. Natomiast część piwnic wykorzystywano jako magazyn sprzętu gospodarczego.`,
          EN: `The granary has been used for centuries to store crops from the ancestral estate. Mainly for the milling of cereals, but also vegetables and fruits. The building was constructed from solid brick walls. It had a ground floor and an attic, which was covered by a gable roof, tiled. The basement part was used as a storage for farm equipment.`,
        },
        sources: [
          {
            label: `trzebownisko.pl`,
            url: `https://trzebownisko.pl/?c=mdAktualnosci-cmPokazTresc-413-2817`,
          },
        ],
      },
      {
        src: school2017,
        alt: { PL: "Szkoła Podstawowa", EN: "Primary School" },
        year: 2017,
        info: {
          PL: `Szkoła w Łące, założona na przełomie 1881/82 roku, początkowo funkcjonowała jako placówka jednoklasowa. Z biegiem lat przekształciła się kolejno w szkołę dwuklasową, a na początku XX wieku w czteroklasową, by ostatecznie stać się siedmioklasową. Jej rozbudowa miała miejsce w latach 50. i 60. XX wieku, finansowana ze składek społecznych oraz państwowych dotacji. W 1967 roku szkoła zyskała status ośmioklasowej. Kolejny ważny etap w jej historii to kapitalny remont przeprowadzony w 1983 roku, który obejmował instalację centralnego ogrzewania, kanalizacji oraz bieżącej wody.`,
          EN: `The school in Łąka, founded at the turn of 1881/82, initially functioned as a one-class facility. Over the years, it was transformed successively into a two-class school, and at the beginning of the 20th century into a four-class school, to ultimately become a seven-class school. Its expansion took place in the 1950s and 1960s, financed by community contributions and state subsidies. In 1967, the school gained the status of an eight-class school. Another important stage in its history was the major renovation carried out in 1983, which included the installation of central heating, sewage, and running water.`,
        },
        sources: [
          {
            label: `zslaka.pl`,
            url: `https://zslaka.pl/historia-szkoly`,
          },
        ],
      },
      {
        src: school2017_2,
        alt: { PL: "Szkoła Podstawowa", EN: "Primary School" },
        year: 2017,
        info: {
          PL: `W latach 80. wieś Łąka intensywnie się rozbudowywała, co prowadziło do wzrostu liczby uczniów oraz braku miejsc w klasach. Pierwotny budynek szkolny zaczął być zagrożeniem z powodu pękających drewnianych stropów. W rezultacie podjęto decyzję o wzniesieniu nowej szkoły. Społeczny Komitet Budowy Szkoły został powołany w grudniu 1990 roku, a prace projektowe trwały przez dwa lata. Budowa rozpoczęła się w kwietniu 1992 roku, a zakończyła w sierpniu 1995 roku. Szkoła została oficjalnie otwarta i poświęcona w listopadzie 1995 roku.`,
          EN: `In the 1980s, the village of Łąka was intensively expanding, leading to an increase in the number of students and a lack of space in classrooms. The original school building began to be a hazard due to cracking wooden ceilings. As a result, the decision was made to construct a new school. The Community School Building Committee was established in December 1990, and the design work lasted for two years. Construction began in April 1992 and ended in August 1995. The school was officially opened and dedicated in November 1995.`,
        },
        sources: [
          {
            label: `zslaka.pl`,
            url: `https://zslaka.pl/historia-szkoly`,
          },
        ],
      },
    ],
  },
  {
    name: "Łukawiec",
    menuOrder: 3,
    description: {
      PL: `Łukawiec jest podzielony na dwie części: Łukawiec Górny i Łukawiec Dolny, z rzeką Wisłok płynącą przez miejscowość. Leży ona 14 km od Rzeszowa. Według danych z Narodowego Spisu Powszechnego Ludności i Mieszkań z 2021 roku, w Łukawcu mieszka około 2425 osób. W wiosce działają dwie parafie: parafia Miłosierdzia Bożego oraz parafia św. Piotra i Pawła. W latach 1954-1961 Łukawiec był siedzibą władz gromady, a po jej likwidacji – centrum gromady Łąka do 1961 roku. W okresie od 1975 do 1998 roku miejscowość administracyjnie przynależała do województwa rzeszowskiego. Na terenie wsi funkcjonują dwa domy ludowe: jeden z nich to odnowiony budynek po dawnej placówce przedszkolnej w Łukawcu Dolnym, a drugi mieści się w Domu Strażaka w Łukawcu Górnym.`,
      EN: `Łukawiec is divided into two parts: Upper Łukawiec and Lower Łukawiec, with the Wisłok River flowing through the village. It is located 14 km from Rzeszów. According to data from the National Census of Population and Housing in 2021, about 2425 people live in Łukawiec. The village has two parishes: the Parish of Divine Mercy and the Parish of Saints Peter and Paul. From 1954 to 1961, Łukawiec was the seat of the gromada authorities, and after its dissolution, it was the center of the Łąka gromada until 1961. Between 1975 and 1998, the village was administratively part of the Rzeszów Voivodeship. There are two community centers in the village: one is a renovated building of the former kindergarten in Lower Łukawiec, and the other is located in the Firefighter’s House in Upper Łukawiec.`,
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
      PL: "Łukawiec to malownicza wieś położona w sercu Podkarpacia, wchodząca w skład Gminy Trzebownisko, znajdująca się w bliskim sąsiedztwie Rzeszowa. Jest to miejsce, gdzie tradycja łączy się z nowoczesnością, a lokalna społeczność pielęgnuje bogate dziedzictwo kulturowe regionu. Otoczona zielonymi wzgórzami i rozległymi polami, Łukawiec oferuje swoim mieszkańcom i odwiedzającym spokój oraz bliskość natury, stanowiąc idealne miejsce dla osób szukających ucieczki od miejskiego zgiełku. ",
      EN: "Jasionka is a small town located in south-eastern Poland, in the Podkarpackie Voivodeship, near Rzeszów. It is known primarily thanks to its developing Rzeszów-Jasionka Airport, which is an important communication point for the region, offering domestic and international connections. Besides its transport role, Jasionka attracts attention thanks to the modern Exhibition and Congress Centre, which is the venue for many significant events, trade fairs, conferences, and business meetings.",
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
      PL: "Łukawiec to malownicza wieś położona w sercu Podkarpacia, wchodząca w skład Gminy Trzebownisko, znajdująca się w bliskim sąsiedztwie Rzeszowa. Jest to miejsce, gdzie tradycja łączy się z nowoczesnością, a lokalna społeczność pielęgnuje bogate dziedzictwo kulturowe regionu. Otoczona zielonymi wzgórzami i rozległymi polami, Łukawiec oferuje swoim mieszkańcom i odwiedzającym spokój oraz bliskość natury, stanowiąc idealne miejsce dla osób szukających ucieczki od miejskiego zgiełku. ",
      EN: "Jasionka is a small town located in south-eastern Poland, in the Podkarpackie Voivodeship, near Rzeszów. It is known primarily thanks to its developing Rzeszów-Jasionka Airport, which is an important communication point for the region, offering domestic and international connections. Besides its transport role, Jasionka attracts attention thanks to the modern Exhibition and Congress Centre, which is the venue for many significant events, trade fairs, conferences, and business meetings.",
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
      PL: "Łukawiec to malownicza wieś położona w sercu Podkarpacia, wchodząca w skład Gminy Trzebownisko, znajdująca się w bliskim sąsiedztwie Rzeszowa. Jest to miejsce, gdzie tradycja łączy się z nowoczesnością, a lokalna społeczność pielęgnuje bogate dziedzictwo kulturowe regionu. Otoczona zielonymi wzgórzami i rozległymi polami, Łukawiec oferuje swoim mieszkańcom i odwiedzającym spokój oraz bliskość natury, stanowiąc idealne miejsce dla osób szukających ucieczki od miejskiego zgiełku. ",
      EN: "Jasionka is a small town located in south-eastern Poland, in the Podkarpackie Voivodeship, near Rzeszów. It is known primarily thanks to its developing Rzeszów-Jasionka Airport, which is an important communication point for the region, offering domestic and international connections. Besides its transport role, Jasionka attracts attention thanks to the modern Exhibition and Congress Centre, which is the venue for many significant events, trade fairs, conferences, and business meetings.",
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
      PL: "Łukawiec to malownicza wieś położona w sercu Podkarpacia, wchodząca w skład Gminy Trzebownisko, znajdująca się w bliskim sąsiedztwie Rzeszowa. Jest to miejsce, gdzie tradycja łączy się z nowoczesnością, a lokalna społeczność pielęgnuje bogate dziedzictwo kulturowe regionu. Otoczona zielonymi wzgórzami i rozległymi polami, Łukawiec oferuje swoim mieszkańcom i odwiedzającym spokój oraz bliskość natury, stanowiąc idealne miejsce dla osób szukających ucieczki od miejskiego zgiełku. ",
      EN: "Jasionka is a small town located in south-eastern Poland, in the Podkarpackie Voivodeship, near Rzeszów. It is known primarily thanks to its developing Rzeszów-Jasionka Airport, which is an important communication point for the region, offering domestic and international connections. Besides its transport role, Jasionka attracts attention thanks to the modern Exhibition and Congress Centre, which is the venue for many significant events, trade fairs, conferences, and business meetings.",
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
      PL: "Łukawiec to malownicza wieś położona w sercu Podkarpacia, wchodząca w skład Gminy Trzebownisko, znajdująca się w bliskim sąsiedztwie Rzeszowa. Jest to miejsce, gdzie tradycja łączy się z nowoczesnością, a lokalna społeczność pielęgnuje bogate dziedzictwo kulturowe regionu. Otoczona zielonymi wzgórzami i rozległymi polami, Łukawiec oferuje swoim mieszkańcom i odwiedzającym spokój oraz bliskość natury, stanowiąc idealne miejsce dla osób szukających ucieczki od miejskiego zgiełku. ",
      EN: "Jasionka is a small town located in south-eastern Poland, in the Podkarpackie Voivodeship, near Rzeszów. It is known primarily thanks to its developing Rzeszów-Jasionka Airport, which is an important communication point for the region, offering domestic and international connections. Besides its transport role, Jasionka attracts attention thanks to the modern Exhibition and Congress Centre, which is the venue for many significant events, trade fairs, conferences, and business meetings.",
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
      PL: "Łukawiec to malownicza wieś położona w sercu Podkarpacia, wchodząca w skład Gminy Trzebownisko, znajdująca się w bliskim sąsiedztwie Rzeszowa. Jest to miejsce, gdzie tradycja łączy się z nowoczesnością, a lokalna społeczność pielęgnuje bogate dziedzictwo kulturowe regionu. Otoczona zielonymi wzgórzami i rozległymi polami, Łukawiec oferuje swoim mieszkańcom i odwiedzającym spokój oraz bliskość natury, stanowiąc idealne miejsce dla osób szukających ucieczki od miejskiego zgiełku. ",
      EN: "Jasionka is a small town located in south-eastern Poland, in the Podkarpackie Voivodeship, near Rzeszów. It is known primarily thanks to its developing Rzeszów-Jasionka Airport, which is an important communication point for the region, offering domestic and international connections. Besides its transport role, Jasionka attracts attention thanks to the modern Exhibition and Congress Centre, which is the venue for many significant events, trade fairs, conferences, and business meetings.",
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
