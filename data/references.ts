import gminaTrzebownisko from "../src/assets/company-logos/gmina-trzebownisko.png";
import gminaTrzebowniskoReference from "../src/assets/company-logos/gmina-trzebownisko-reference.jpg";
import waran from "../src/assets/company-logos/waran.png";
import waranReference from "../src/assets/company-logos/waran-reference.jpg";
import innoreg from "../src/assets/company-logos/innoreg.png";
import innoregReference from "../src/assets/company-logos/innoreg-reference.jpg";
import tubisFilm from "../src/assets/company-logos/tubis-film.png";
import tubisFilmReference from "../src/assets/company-logos/tubis-film-reference.jpg";
import visualArtStudio from "../src/assets/company-logos/visual-art-studio.png";
import visualArtStudioReference from "../src/assets/company-logos/visual-art-studio-reference.jpg";
import newVentures from "../src/assets/company-logos/new-ventures.png";
import newVenturesReference from "../src/assets/company-logos/new-ventures-reference.jpg";
import kamko from "../src/assets/company-logos/kamko.png";
import kamkoReference from "../src/assets/company-logos/kamko-reference.jpg";
import videoMat from "../src/assets/company-logos/videomat.png";
import videoMatReference from "../src/assets/company-logos/videomat-reference.jpg";

export type Reference = {
  id: number;
  logo: string;
  companyName: string;
  descriptionPL: string;
  descriptionEN: string;
  referenceImage: string;
};

const REFERENCES: readonly Reference[] = [
  {
    id: 0,
    logo: gminaTrzebownisko,
    companyName: "Urząd Gminy Trzebownisko",
    descriptionPL:
      "„Na szczególne uznanie zasługuje stworzenie w 2018 roku spotu promocyjnego dla Gminy, dostępnego na platformie YouTube…”",
    descriptionEN:
      "“The promotional video made for the municipality in 2018 and available on YouTube deserves special recognition…”",
    referenceImage: gminaTrzebowniskoReference,
  },
  {
    id: 1,
    logo: waran,
    companyName: "Waran Regały",
    descriptionPL:
      "„Pan Michał reagował na bieżąco na wszelkie nasze sugestie dotyczące projektu, jednocześnie sam wykazywał się dużą kreatywnością…”",
    descriptionEN:
      "“Mr. Michał reacted promptly to all our suggestions regarding the project, while also showing great creativity…”",
    referenceImage: waranReference,
  },
  {
    id: 2,
    logo: innoreg,
    companyName: "Innoreg Sp. z o.o.",
    descriptionPL:
      "„Pan Michał wykazał się nie tylko zaangażowaniem, ale również strategicznym myśleniem w zakresie logistyki projektu…”",
    descriptionEN:
      "“Mr. Michał demonstrated not only commitment but also strategic thinking in terms of the project’s logistics…”",
    referenceImage: innoregReference,
  },
  {
    id: 3,
    logo: tubisFilm,
    companyName: "Tubis Film",
    descriptionPL:
      "„[…] Tworząc filmy, które konsekwentnie opowiadały historie par młodych, równocześnie podkreślając ich indywidualny charakter”.",
    descriptionEN:
      "“[…] Creating videos that consistently told the stories of young couples, simultaneously emphasizing their individual character.”",
    referenceImage: tubisFilmReference,
  },
  {
    id: 4,
    logo: visualArtStudio,
    companyName: "Visual ART Studio",
    descriptionPL:
      "„Dzięki wrażliwości artystycznej oraz technicznym umiejętnościom, filmy stworzone przez niego nie były tylko zwykłym montażem scen…”",
    descriptionEN:
      "“Thanks to the artistic sensitivity and technical skills, the films created by him were not just ordinary scene montages…”",
    referenceImage: visualArtStudioReference,
  },
  {
    id: 5,
    logo: newVentures,
    companyName: "New Ventures Sp. z o.o.",
    descriptionPL:
      "„Rekomendujemy współpracę z Panem Michałem Krudyszem, uważając go za osobę godną zaufania oraz niezawodnego partnera”.",
    descriptionEN:
      "“We recommend cooperating with Mr. Michał Krudysz, considering him a trustworthy person and a reliable partner.”",
    referenceImage: newVenturesReference,
  },
  {
    id: 6,
    logo: kamko,
    companyName: "F.H.U. Kamko",
    descriptionPL:
      "„Oprócz filmowania, Pan Michał Krudysz podjął się również odpowiedzialności za postprodukcję. Jego dbałość o odpowiedni dobór ścieżki dźwiękowej…”",
    descriptionEN:
      "“In addition to filming, Mr. Michał Krudysz also took on the responsibility for post-production. His attention to the proper selection of the soundtrack…”",
    referenceImage: kamkoReference,
  },
  {
    id: 7,
    logo: videoMat,
    companyName: "Videomat",
    descriptionPL:
      "„[…] Pan Michał przekształcał materiały w taki sposób, aby kolorystyka dodatkowo podkreślała i uzupełniała przedstawianą historię”.",
    descriptionEN:
      "“[…] Mr. Michał transformed the materials in such a way that the color scheme additionally emphasized and complemented the presented story.”",
    referenceImage: videoMatReference,
  },
];

export default REFERENCES;
