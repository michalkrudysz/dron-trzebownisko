import type { Localized } from "./language";

// Labels, captions and messages of the shared controls and components.
type InterfaceCopy = {
  close: string;
  retry: string;
  mainMenu: string;
  switchLanguage: string;
  previousPhoto: string;
  nextPhoto: string;
  reloadPhoto: string;
  captionYear: string;
  funFact: string;
  source: string;
  play: string;
  pause: string;
  playFilm: (title: string) => string;
  fullScreen: string;
  exitFullScreen: string;
  back10: string;
  forward10: string;
  videoPosition: string;
  videoLoading: string;
  videoFailed: string;
  yearOfProduction: string;
  editingTimeline: string;
  featuredPhotos: string;
  availableMaterials: string;
  viewDocument: string;
  openDocument: string;
  scan: (company: string) => string;
  scanLoading: string;
  scanFailed: string;
  pageFailed: string;
};

const INTERFACE_CONTENT = {
  PL: {
    close: "Zamknij",
    retry: "Spróbuj ponownie",
    mainMenu: "Menu główne",
    switchLanguage: "EN – English",
    previousPhoto: "Poprzednie zdjęcie",
    nextPhoto: "Następne zdjęcie",
    reloadPhoto: "Wczytaj zdjęcie ponownie",
    captionYear: "Rok z archiwalnego podpisu",
    funFact: "Ciekawostka",
    source: "Źródło",
    play: "Odtwórz",
    pause: "Pauza",
    playFilm: (title) => `Odtwórz ${title}`,
    fullScreen: "Pełny ekran",
    exitFullScreen: "Wyjdź z pełnego ekranu",
    back10: "Cofnij o 10 sekund",
    forward10: "Przewiń o 10 sekund",
    videoPosition: "Pozycja filmu",
    videoLoading: "Ładowanie filmu…",
    videoFailed: "Nie udało się wczytać filmu.",
    yearOfProduction: "Rok produkcji",
    editingTimeline: "Oś czasu montażu w Adobe Premiere Pro",
    featuredPhotos: "Zdjęcia warte uwagi",
    availableMaterials: "Dostępne materiały",
    viewDocument: "Pokaż dokument",
    openDocument: "Otwórz dokument w nowej karcie",
    scan: (company) => `Skan referencji · ${company}`,
    scanLoading: "Ładowanie skanu…",
    scanFailed: "Nie udało się wczytać skanu.",
    pageFailed: "Nie udało się wczytać strony",
  },
  EN: {
    close: "Close",
    retry: "Try again",
    mainMenu: "Main menu",
    switchLanguage: "PL – Polski",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    reloadPhoto: "Reload photo",
    captionYear: "Year in the original caption",
    funFact: "Fun fact",
    source: "Source",
    play: "Play",
    pause: "Pause",
    playFilm: (title) => `Play ${title}`,
    fullScreen: "Full screen",
    exitFullScreen: "Exit full screen",
    back10: "Back 10 seconds",
    forward10: "Forward 10 seconds",
    videoPosition: "Video position",
    videoLoading: "Loading video…",
    videoFailed: "The video could not be loaded.",
    yearOfProduction: "Year of production",
    editingTimeline: "Editing timeline in Adobe Premiere Pro",
    featuredPhotos: "Featured photos",
    availableMaterials: "Available materials",
    viewDocument: "View the document",
    openDocument: "Open document in a new tab",
    scan: (company) => `Reference letter · ${company}`,
    scanLoading: "Loading scan…",
    scanFailed: "The scan could not be loaded.",
    pageFailed: "The page could not be loaded",
  },
} satisfies Localized<InterfaceCopy>;

export default INTERFACE_CONTENT;
