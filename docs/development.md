# Development guide

[Project tour](../README.md) · **English** · [Polski](#polski)

## Run and test

Use Node.js 24 and npm 11. If you use nvm, run `nvm install` in the project directory to select the version in [.nvmrc](../.nvmrc). In an existing checkout, start with `npm ci`. Run `npm run dev` to start Vite, then open the address it prints, usually [localhost:5173](http://localhost:5173/).

```sh
npm run typecheck
npm run lint
npx playwright install --only-shell chromium
npm test
```

Playwright builds the site and serves it on `127.0.0.1:4173` during the tests. Keep that port free. Install the browsers once per Playwright version. For all three browser engines, run the following commands.

```sh
npx playwright install firefox webkit
npm test -- --browser all
```

If Firefox reports `Could not find profile folder` on macOS, retry with a [temporary home directory for this test run](https://github.com/microsoft/playwright/issues/42768).

```sh
CFFIXED_USER_HOME="$(mktemp -d)" npm test -- --browser firefox
```

The [tests](../tests) cover routing, language changes, loading, keyboard and touch input, the video player, client letters and quiz scoring. The [gallery tests](../tests/photos.spec.ts) open every photograph in both languages and check its title, year, description and sources. The [typography tests](../tests/typography.spec.ts) check line breaks, enlarged text, long place names and the quiz timer.

## Find the code

| Area | Where to start |
| --- | --- |
| Routes | [App.tsx](../src/App.tsx) loads pages on demand. [paths.ts](../src/paths.ts) defines the URLs. |
| Layout | [Pages](../src/pages), [components](../src/components) and their Sass modules |
| Language | [Language provider](../src/store/language/LanguageProvider.tsx) and optional local storage |
| Content | [Bilingual text and media data](../data), [original images, scans and films](../src/assets) |
| Build | [Vite configuration](../vite.config.ts) and [package scripts](../package.json) |

The site uses React 18, React Router 7 and Vite 8. The [loading screen initializer](../src/prepareLoadingScreen.ts) runs in the initial HTML to set the language and footer date before React starts. All routes share the [footer](../src/components/_footer.scss). The blue glow is half as strong away from home, including during loading.

[Page readiness](../src/utils/pageAssetsReady.ts) includes fonts and decoded images down to the last thumbnail. The home carousel waits for eight logos and the quiz waits for five photos. A failed font falls back to the system font. Slow or failed loads offer a retry. Full-size photos, scans and films load on demand.

The [home carousel](../src/pages/HomePage.tsx) rotates through eight client quotes, bringing one to the top every five seconds. It shows three cards by default. When the container is wider than 61 rem and the viewport is at least 48 rem tall, a fourth card moves from the bottom to the top and fades into the next quote. Hovering over the cards or focusing one with the keyboard pauses the rotation. Behind an open letter, the cards keep changing without animation. Reduced motion disables rotation.

On the [references page](../src/pages/References.tsx), the author’s note stays in view on wide, tall screens. Phones initially show three lines. The [viewfinder](../src/utils/useRowTarget.ts) follows the pointer, keyboard focus or touch scrolling. Selecting a letter opens its scan. In the [quiz](../src/pages/Quiz.tsx), each question has a ten-second countdown. Opening the mobile menu pauses it until the question is visible again.

A [dialog](../src/components/Dialog.tsx) keeps its close button on the top right corner of the photo, film or letter. The [film player](../src/components/VideoModal.tsx) takes the proportions of its film. In full screen, the controls lie over the film and fade after three seconds without input. Escape leaves full screen before it closes the film, and F switches the mode. An iPhone opens the film in the system player.

## TypeScript conventions

`npm run typecheck` uses the [TypeScript 7.1 compiler](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/) through the `@typescript/native` npm alias. The `typescript` alias exposes the TypeScript 6 API to [typescript-eslint](https://typescript-eslint.io/users/dependency-versions/). This follows [Microsoft’s side-by-side setup](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6-0).

[tsconfig.app.json](../tsconfig.app.json) covers the app and data. [tsconfig.node.json](../tsconfig.node.json) covers tooling and tests. Both inherit strict checking, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` from [tsconfig.json](../tsconfig.json). Dependency declarations are checked too.

- Use `type`, `import type` and `T[]` or `readonly T[]`.
- Narrow unions with runtime checks. [Selection](../src/types/quiz.ts) pairs a skipped result with a null index and an answered result with a numeric index.
- Use `satisfies` to check a literal while preserving inference. [ESLint](../eslint.config.ts) rejects type assertions, non-null assertions, explicit `any` and JavaScript source files.

## Edit content

- Write both languages with ordinary spaces. Pass visible copy through [typeset](../src/utils/typography.ts) to keep one-letter words, initials and units with their neighbours. Keep original strings for image alternatives, search values and links. The [home introduction](../data/homePageContent.ts) groups its closing phrase when space permits.
- The [village galleries](../data/municipalityOfTrzebownisko.ts) contain 44 photographs and the [portfolio](../data/portfolioPhotos.ts) contains 50. For each [photo](../data/photos.ts), describe the image and write a distinct fact in both languages. Retain the year in the original caption even when the file name differs. Include at least one [HTTPS source](../data/source.ts). Link to the exact PDF page when possible.
- Keep the original PNG in its gallery folder. [Preview generation](../src/utils/previewSources.ts) produces WebP images at 512 and 1024 pixels. The viewer keeps the preview if the original fails to load. Update the counts in the [photo tests](../tests/photos.spec.ts) and [README](../README.md) when adding or removing images.
- In [questions.ts](../data/questions.ts), list the correct answer first, followed by three alternatives. The UI shuffles the options and preserves the order and selection across language changes.

## Deploy

Run `npm run build` and `npm run preview` to inspect the production build locally. Serve the contents of `dist/` at the site root, including the hidden [.htaccess](../public/.htaccess) on Apache. Upload new assets before replacing `index.html`. Keep the previous assets available so open tabs can finish navigating.

On Apache, enable `mod_rewrite` and allow `FileInfo` overrides. With `mod_headers`, browsers revalidate the HTML and cache versioned assets for a year. Vite changes the URL when the file changes. Other hosts should apply the same policy, serve `index.html` for routes such as `/discover` and return 404 for missing assets. Verify these rules on the deployment host because the Vite servers ignore `.htaccess`.

---

## Polski

[Prezentacja projektu](../README.md#polski) · [English](#development-guide)

### Uruchamianie i testy

Użyj Node.js 24 i npm 11. Jeśli korzystasz z nvm, polecenie `nvm install` w katalogu projektu wybierze wersję z pliku [.nvmrc](../.nvmrc). W pobranym repozytorium zainstaluj zależności poleceniem `npm ci`. Następnie uruchom `npm run dev` i otwórz adres podany przez Vite, zwykle [localhost:5173](http://localhost:5173/).

```sh
npm run typecheck
npm run lint
npx playwright install --only-shell chromium
npm test
```

Playwright buduje stronę i uruchamia serwer testowy pod adresem `127.0.0.1:4173`. Port musi być wolny. Przeglądarki wystarczy zainstalować raz dla danej wersji Playwright. Aby uruchomić testy we wszystkich trzech silnikach, wykonaj poniższe polecenia.

```sh
npx playwright install firefox webkit
npm test -- --browser all
```

Jeśli Firefox w systemie macOS zgłosi błąd `Could not find profile folder`, powtórz test z [tymczasowym katalogiem domowym](https://github.com/microsoft/playwright/issues/42768). Zmiana dotyczy tylko tego uruchomienia.

```sh
CFFIXED_USER_HOME="$(mktemp -d)" npm test -- --browser firefox
```

[Testy](../tests) obejmują nawigację, zmianę języka, ładowanie, obsługę klawiaturą i dotykiem, odtwarzacz, referencje oraz wyniki quizu. [Testy galerii](../tests/photos.spec.ts) otwierają każde zdjęcie w obu językach i sprawdzają tytuł, rok, opis oraz źródła. [Testy typografii](../tests/typography.spec.ts) sprawdzają łamanie wierszy, powiększony tekst, długie nazwy miejscowości i zegar quizu.

### Struktura projektu

| Obszar | Pliki |
| --- | --- |
| Nawigacja | [App.tsx](../src/App.tsx) ładuje widoki na żądanie. [paths.ts](../src/paths.ts) określa ich adresy. |
| Układ | [Strony](../src/pages), [komponenty](../src/components) i ich moduły Sass |
| Język | [Wybór języka](../src/store/language/LanguageProvider.tsx) i opcjonalny zapis w pamięci przeglądarki |
| Treści | [Teksty i dane w obu językach](../data), [oryginały zdjęć, skanów i filmów](../src/assets) |
| Budowanie | [Konfiguracja Vite](../vite.config.ts) i [skrypty npm](../package.json) |

Strona korzysta z React 18, React Router 7 i Vite 8. [Skrypt ekranu ładowania](../src/prepareLoadingScreen.ts) ustawia język i datę w stopce jeszcze przed uruchomieniem Reacta. Wszystkie strony mają wspólną [stopkę](../src/components/_footer.scss). Na podstronach niebieska poświata ma o połowę mniejsze krycie, również podczas ładowania.

[Przed pokazaniem strony](../src/utils/pageAssetsReady.ts) aplikacja czeka na fonty i obrazy, w tym ostatnią miniaturę. Karuzela na stronie głównej czeka na osiem logotypów, a quiz na pięć zdjęć. W razie problemu z fontem przeglądarka użyje czcionki systemowej. Jeśli ładowanie trwa długo lub się nie powiedzie, można je ponowić. Oryginały zdjęć, skany i filmy pobierają się na żądanie.

[Karuzela na stronie głównej](../src/pages/HomePage.tsx) co pięć sekund pokazuje kolejną z ośmiu opinii. Domyślnie widać trzy karty. Gdy kontener jest szerszy niż 61 rem, a okno ma co najmniej 48 rem wysokości, widać też czwartą kartę. Wraca ona z dołu na górę i ustępuje miejsca kolejnemu cytatowi. Najechanie kursorem na karty lub wybranie karty klawiszem Tab wstrzymuje obrót. Za otwartym listem opinie zmieniają się bez animacji. Włączenie w systemie ograniczenia ruchu wyłącza automatyczną zmianę opinii.

Na [stronie referencji](../src/pages/References.tsx) wstęp pozostaje widoczny na dużych ekranach. Na telefonie widać początkowo trzy wiersze. [Ramka celownika](../src/utils/useRowTarget.ts) podąża za kursorem, wyborem z klawiatury lub przewijaniem palcem. Wybranie pozycji otwiera skan listu. W [quizie](../src/pages/Quiz.tsx) na odpowiedź na każde pytanie jest dziesięć sekund. Otwarcie mobilnego menu zatrzymuje zegar do czasu powrotu do pytania.

[Okno](../src/components/Dialog.tsx) trzyma przycisk zamknięcia przy prawym górnym rogu zdjęcia, filmu lub listu. [Odtwarzacz](../src/components/VideoModal.tsx) przyjmuje proporcje filmu. W trybie pełnoekranowym sterowanie leży na filmie i znika po trzech sekundach bez ruchu. Klawisz Esc najpierw zamyka pełny ekran, a dopiero potem film. Klawisz F przełącza tryb. Na iPhonie film otwiera się w odtwarzaczu systemowym.

### Konwencje w TypeScripcie

Polecenie `npm run typecheck` korzysta z [kompilatora TypeScript 7.1](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/) przez alias npm `@typescript/native`. Alias `typescript` udostępnia API TypeScript 6 narzędziu [typescript-eslint](https://typescript-eslint.io/users/dependency-versions/). To konfiguracja [równoległych wersji opisana przez Microsoft](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6-0).

Plik [tsconfig.app.json](../tsconfig.app.json) obejmuje aplikację i dane, a [tsconfig.node.json](../tsconfig.node.json) narzędzia oraz testy. Oba dziedziczą tryb ścisły, `noUncheckedIndexedAccess` i `exactOptionalPropertyTypes` z [tsconfig.json](../tsconfig.json). Kompilator sprawdza również deklaracje typów w zależnościach.

- Stosuj `type`, `import type` oraz tablice `T[]` lub `readonly T[]`.
- Zawężaj unie przez sprawdzanie wartości. Typ [Selection](../src/types/quiz.ts) łączy pominięcie pytania z indeksem `null`, a udzielenie odpowiedzi z indeksem liczbowym.
- Używaj `satisfies` do sprawdzania literałów z zachowaniem wnioskowania typów. [ESLint](../eslint.config.ts) odrzuca rzutowania, jawne `any`, pliki źródłowe JavaScript oraz użycie operatora `!` do wykluczenia wartości `null` i `undefined`.

### Edycja treści

- Pisz teksty w obu językach ze zwykłymi spacjami. Funkcja [typeset](../src/utils/typography.ts) wiąże z sąsiednimi wyrazami pojedyncze litery, inicjały i jednostki. Zachowaj oryginalny zapis tekstów alternatywnych, wartości wyszukiwania i adresów. W [powitaniu](../data/homePageContent.ts) końcowe wyrazy zdania pozostają razem, jeśli mieszczą się w jednym wierszu.
- [Galerie miejscowości](../data/municipalityOfTrzebownisko.ts) zawierają 44 zdjęcia, a [portfolio](../data/portfolioPhotos.ts) 50. Dla każdego [zdjęcia](../data/photos.ts) napisz opis i osobną ciekawostkę w obu językach. Zachowaj rok z pierwotnego podpisu, nawet jeśli nazwa pliku podaje inny. Dodaj co najmniej jedno [źródło HTTPS](../data/source.ts). Jeśli możesz, wskaż konkretną stronę pliku PDF.
- Oryginalny plik PNG umieść w katalogu galerii. [Generator podglądów](../src/utils/previewSources.ts) tworzy obrazy WebP o szerokości 512 i 1024 pikseli. Jeśli oryginał się nie wczyta, w galerii pozostanie podgląd. Po zmianie liczby zdjęć zaktualizuj [testy](../tests/photos.spec.ts) i [README](../README.md#polski).
- W pliku [questions.ts](../data/questions.ts) zapisz najpierw prawidłową odpowiedź, a potem trzy pozostałe. Aplikacja losuje ich kolejność i zachowuje ją wraz z wyborem gracza po zmianie języka.

### Publikacja strony

Uruchom `npm run build`, a następnie `npm run preview`, aby obejrzeć lokalnie wersję produkcyjną. Umieść zawartość `dist/` w głównym katalogu witryny. Na serwerze Apache uwzględnij ukryty plik [.htaccess](../public/.htaccess). Najpierw prześlij nowe zasoby, potem podmień `index.html`. Zachowaj poprzednie zasoby dla osób, które mają już otwartą stronę.

Na serwerze Apache włącz `mod_rewrite` i zezwól na dyrektywy z grupy `FileInfo`. Dzięki `mod_headers` przeglądarka sprawdza aktualność HTML i może przechowywać zasoby z wersją w nazwie przez rok. Vite zmienia adres pliku po zmianie jego zawartości. Na innych serwerach ustaw te same zasady. Dla ścieżek takich jak `/discover` zwracaj `index.html`, a dla brakujących zasobów kod 404. Sprawdź reguły na serwerze docelowym, ponieważ serwery Vite nie czytają `.htaccess`.

---

## Earlier designs · Wcześniejsze wersje

These recordings show the previous interface. [See the current version](../README.md).

Nagrania poniżej pokazują poprzedni interfejs. [Zobacz aktualną wersję](../README.md#polski).

[Mockup · Makieta](assets/mockup.jpg) · [Home · Strona główna](assets/1.gif) · [Portfolio](assets/2.gif) · [Explore · Odkryj gminę](assets/3.gif) · [Quiz](assets/4.gif) · [References · Referencje](assets/5.gif)
