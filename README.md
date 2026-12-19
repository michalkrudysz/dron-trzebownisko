# DronTrzebownisko.pl

Michał Krudysz’s aerial photography and film portfolio. Visitors can explore nine villages in the municipality of Trzebownisko, browse 94 photographs, play six films, read client references and take a quiz about Jasionka. The site supports Polish and English.

## Run locally

Use Node.js 24 and npm 11. If you have nvm, run `nvm install` in the project directory to select the version in `.nvmrc`.

```sh
git clone --branch dev https://github.com/michalkrudysz/dron-trzebownisko.git
cd dron-trzebownisko
npm ci
npm run dev
```

Open the local address Vite prints in the terminal, usually [localhost:5173](http://localhost:5173/). When working in an existing checkout, start with `npm ci`. To restart the site with the same dependencies, run `npm run dev`.

## Check a change

```sh
npm run typecheck
npm run lint
npx playwright install --only-shell chromium
npm test
```

The browser installation is needed once per Playwright version. The suite runs the production build, starts a temporary server on `127.0.0.1:4173` and checks navigation, language switching, content, media controls, quiz scoring and responsive layouts. Keep that port free during tests. The gallery tests open every photograph in both languages and check its title, year, description and source links.

For a cross-browser check, install the other two Playwright engines with `npx playwright install firefox webkit` and run `npm test -- --browser all`. The [typography tests](tests/typography.spec.ts) measure line breaks in both languages and check enlarged text, longer place names and the quiz timer.

To preview a production build separately, run `npm run build` followed by `npm run preview`. Deploy the contents of `dist/` at the site root. The host must serve `index.html` for client routes such as `/discover`. The Apache rewrite rules live in [public/.htaccess](public/.htaccess).

On Apache, enable `mod_rewrite` and allow `FileInfo` overrides. With `mod_headers`, the browser revalidates the HTML and can keep fingerprinted assets for a year. Vite changes the URL when the file changes. Other hosts should apply the same policy and return 404 for missing assets. Upload the new assets before replacing `index.html`. Retaining assets from the previous release allows an already open tab to finish navigating. Check the rules on the deployment host because Vite's development and preview servers do not read `.htaccess`.

## Project map

| Path | Contents |
| --- | --- |
| [src/App.tsx](src/App.tsx) and [src/paths.ts](src/paths.ts) | React 18 entry routes with React Router 7 and lazy page imports |
| [src/pages](src/pages) and [src/components](src/components) | Page layouts, controls, dialogs and scoped Sass styles |
| [src/store/language](src/store/language) | Language selection and optional persistence in local storage |
| [src/assets](src/assets) | Original photos, client logos, document scans and videos |
| [data](data) | Typed copy, media imports, sources and quiz questions |
| [tests](tests) | Playwright scenarios for the production bundle |

Every page ends with the same [responsive footer](src/components/_footer.scss). The blue glow is half as strong away from the home page. The loading screen uses the destination’s footer style too. Vite includes the [loading screen initializer](src/prepareLoadingScreen.ts) in the initial HTML so the saved language and current year appear before the main script arrives.

Each route waits for its styles, fonts and decoded images, including the last gallery thumbnail. If a font fails, the browser uses the system font. All eight home logos and the five quiz images are ready before the rotation or timer starts. A slow connection exposes a reload link. If a page module fails or an image has no working fallback, visitors can retry. Full-resolution photos, scans and films load on request.

Home shows the references as a carousel in the order of the references page. Phones, tablets and low windows show three cards: every five seconds the next of the eight turns in at the top, the others move down one place and the last one turns out. A tall two-column window shows four cards that turn in a circle: three move down one place and the fourth returns to the top, where the next reference takes its place. A pointer over the cards or keyboard focus on one holds the current set. An open reference does not stop the carousel: the cards keep changing places behind it. The site respects the system preference for reduced motion. The [quiz](http://localhost:5173/quiz) gives players ten seconds per question. Opening the mobile menu pauses the countdown until the question is visible again.

The [references page](src/pages/References.tsx) places the author’s note beside an open list of eight references. A window that is wide and tall enough keeps the note in view while the list scrolls. A phone shows the first three lines of the note until the visitor asks for more. A viewfinder frame marks the reference under the pointer or keyboard focus. On touch screens it moves from the first reference to the last as the page scrolls. Selecting a reference opens the scan of its letter.

## TypeScript conventions

Vite 8 bundles the site. `npm run typecheck` uses the [TypeScript 7.1 compiler](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/) through the `@typescript/native` npm alias. The `typescript` alias exposes the TypeScript 6 API to [typescript-eslint](https://typescript-eslint.io/users/dependency-versions/). This follows [Microsoft’s side-by-side setup](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6-0).

[tsconfig.app.json](tsconfig.app.json) covers the browser code and data. [tsconfig.node.json](tsconfig.node.json) covers tooling and tests. Both inherit strict checking, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` from [tsconfig.json](tsconfig.json). Dependency declarations are checked too.

- Use `type` aliases, `import type` for type-only dependencies, and `T[]` or `readonly T[]` for arrays.
- Narrow unions with runtime checks. For example, [Selection](src/types/quiz.ts) pairs a skipped result with a null index and an answered result with a numeric index.
- Use `satisfies` when a literal needs validation while preserving inference. ESLint rejects type assertions, non-null assertions, explicit `any` and JavaScript source files.

## Edit content

Write Polish and English copy with ordinary spaces. Pass visible text through [typeset](src/utils/typography.ts) to keep one-letter words, initials and units with their neighbours. Preserve the original text for image alternatives, search values and links. The [home introduction](data/homePageContent.ts) groups the final phrase so that it can wrap as a unit when space permits.

The [village gallery](data/municipalityOfTrzebownisko.ts) has 44 photographs and the [portfolio](data/portfolioPhotos.ts) has 50. For each [photo](data/photos.ts), describe the image and supply a distinct fact in both `PL` and `EN`. Retain the year in the original caption even when the file name differs. Include at least one [HTTPS source](data/source.ts) for the fact. Link to the exact page of a PDF where possible.

Keep the original PNG in its gallery folder. [Preview generation](src/utils/previewSources.ts) uses 512-pixel WebP thumbnails for grids and an additional 1024-pixel option for larger previews. Opening a photograph requests the original. If that request fails, the preview stays visible. Update the gallery counts in [the photo tests](tests/photos.spec.ts) when adding or removing images.

In [questions.ts](data/questions.ts), list the correct answer first and provide three alternatives. The UI shuffles the options while keeping the same order and selection across language changes.

## Earlier designs

These archives show previous layouts. Open the [mockup](docs/assets/mockup.jpg) or the recorded walkthroughs for [home](docs/assets/1.gif), [portfolio](docs/assets/2.gif), [discovery](docs/assets/3.gif), [quiz](docs/assets/4.gif) and [references](docs/assets/5.gif).

## License

Proprietary. All rights reserved by Michał Krudysz.
