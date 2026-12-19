import type { Localized } from "./language";

type ExploreCopy = {
  header: string;
  subHeader: string;
  quizTitle: string;
  quizDescription: string;
  quizButton: string;
  untimed: string;
  findPlaceTitle: string;
  findPlaceDescription: string;
  allVillages: string;
  noOptions: string;
  allLocalities: string;
  locationDescription: string;
};

const EXPLORE_MUNICIPALITY_CONTENT = {
  PL: {
    header: "Odkryj gminę",
    subHeader: "Zagraj w quiz lub znajdź interesujące miejsce",
    quizTitle: "Quiz",
    quizDescription:
      "Sprawdź, jak dobrze znasz Jasionkę. Masz 10 sekund na każde z pięciu pytań.",
    quizButton: "Rozpocznij",
    untimed: "Graj bez limitu czasu",
    findPlaceTitle: "Znajdź miejsce",
    findPlaceDescription:
      "Wybierz miejscowość, by wyświetlić dostępne materiały.",
    allVillages: "Wszystkie",
    noOptions: "Brak opcji",
    allLocalities: "Wszystkie miejscowości",
    locationDescription:
      "(Kliknięcie na zdjęcie odsłoni więcej informacji o tym miejscu)",
  },
  EN: {
    header: "Explore the Municipality",
    subHeader: "Play a quiz or find an interesting place",
    quizTitle: "Quiz",
    quizDescription:
      "How well do you know Jasionka? You have 10 seconds for each of the five questions.",
    quizButton: "Start",
    untimed: "Play without a time limit",
    findPlaceTitle: "Find a place",
    findPlaceDescription: "Select a village to view available materials.",
    allVillages: "All villages",
    noOptions: "No options",
    allLocalities: "All localities",
    locationDescription:
      "(Clicking on the picture will reveal more information about this place)",
  },
} satisfies Localized<ExploreCopy>;

export default EXPLORE_MUNICIPALITY_CONTENT;
