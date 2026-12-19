import type { Localized } from "./language";

interface ExploreCopy {
  header: string;
  subHeader: string;
  quizTitle: string;
  quizDescription: string;
  quizButton: string;
  findPlaceTitle: string;
  findPlaceDescription: string;
  allVillages: string;
  noOptions: string;
  allLocalities: string;
  locationDescription: string;
}

const EXPLORE_MUNICIPALITY_CONTENT = {
  PL: {
    header: "Odkryj gminę",
    subHeader: "Zagraj w quiz lub znajdź interesujące miejsce",
    quizTitle: "Quiz",
    quizDescription:
      "Rozwiąż quiz i sprawdź swoją wiedzę o Gminie Trzebownisko.",
    quizButton: "Rozpocznij",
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
      "Solve the quiz and check your knowledge about the Trzebownisko Municipality.",
    quizButton: "Start",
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
