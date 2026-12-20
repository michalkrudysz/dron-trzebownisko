import type { Localized } from "./language";

type ExploreCopy = {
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
  // Spoken by screen readers while the village search is in use.
  search: {
    results: (count: number) => string;
    listGuidance: string;
    inputGuidance: string;
    selected: (name: string) => string;
    cleared: string;
    option: (
      name: string,
      selected: boolean,
      position: number,
      total: number
    ) => string;
  };
};

const EXPLORE_MUNICIPALITY_CONTENT = {
  PL: {
    header: "Odkryj gminę",
    subHeader: "Zagraj w quiz lub znajdź interesujące miejsce",
    quizTitle: "Quiz",
    quizDescription:
      "Sprawdź, jak dobrze znasz Jasionkę. Masz 10 sekund na każde z pięciu pytań.",
    quizButton: "Rozpocznij",
    findPlaceTitle: "Znajdź miejsce",
    findPlaceDescription:
      "Wybierz miejscowość, by wyświetlić dostępne materiały.",
    allVillages: "Wszystkie",
    noOptions: "Brak opcji",
    allLocalities: "Wszystkie miejscowości",
    locationDescription:
      "(Kliknięcie na zdjęcie odsłoni więcej informacji o tym miejscu)",
    search: {
      results: (count) => `Liczba wyników to ${count}.`,
      listGuidance:
        "Przeglądaj strzałkami. Enter zatwierdza wybór, Escape zamyka listę.",
      inputGuidance: "Wpisz nazwę miejscowości lub otwórz listę strzałką w dół.",
      selected: (name) => `Wybrana miejscowość to ${name}.`,
      cleared: "Wyczyszczono wybór miejscowości.",
      option: (name, selected, position, total) =>
        `${name}${selected ? ", zaznaczona" : ""}, ${position} z ${total}.`,
    },
  },
  EN: {
    header: "Explore the Municipality",
    subHeader: "Play a quiz or find an interesting place",
    quizTitle: "Quiz",
    quizDescription:
      "How well do you know Jasionka? You have 10 seconds for each of the five questions.",
    quizButton: "Start",
    findPlaceTitle: "Find a place",
    findPlaceDescription: "Select a village to view available materials.",
    allVillages: "All villages",
    noOptions: "No options",
    allLocalities: "All localities",
    locationDescription:
      "(Clicking on the picture will reveal more information about this place)",
    search: {
      results: (count) =>
        `${count} result${count === 1 ? "" : "s"} available.`,
      listGuidance:
        "Use the arrow keys to browse. Enter selects, Escape closes the list.",
      inputGuidance: "Type a village name or open the list with the down arrow.",
      selected: (name) => `Selected village: ${name}.`,
      cleared: "Village selection cleared.",
      option: (name, selected, position, total) =>
        `${name}${selected ? ", selected" : ""}, ${position} of ${total}.`,
    },
  },
} satisfies Localized<ExploreCopy>;

export default EXPLORE_MUNICIPALITY_CONTENT;
