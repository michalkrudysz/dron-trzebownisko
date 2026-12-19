# DronTrzebownisko.pl

Michał Krudysz’s aerial photography and film portfolio. Visitors can explore nine villages in the municipality of Trzebownisko, browse photos, play six films, read client references and take a quiz about Jasionka. The site supports Polish and English.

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

The browser installation is needed once per Playwright version. The suite runs the production build, starts a temporary server on `127.0.0.1:4173` and checks navigation, language switching, content, media controls, quiz scoring and responsive layouts. Keep that port free during tests.

To preview a production build separately, run `npm run build` followed by `npm run preview`. Deploy the contents of `dist/` at the site root. The host must serve `index.html` for client routes such as `/discover`. The Apache rewrite rules live in [public/.htaccess](public/.htaccess).

## Project map

| Path | Contents |
| --- | --- |
| [src/App.tsx](src/App.tsx) and [src/paths.ts](src/paths.ts) | React 18 entry routes with React Router 7 and lazy page imports |
| [src/pages](src/pages) and [src/components](src/components) | Page layouts, controls, dialogs and scoped Sass styles |
| [src/store/language](src/store/language) | Language selection and optional persistence in local storage |
| [src/assets](src/assets) | Original photos, client logos, document scans and videos |
| [data](data) | Typed copy, media imports, sources and quiz questions |
| [tests](tests) | Playwright scenarios for the production bundle |

Home shows three references at a time. They rotate automatically every 2.5 seconds. Hovering holds the current set. Focusing or pressing a card stops rotation for the rest of the visit to that page. The site respects the system preference for reduced motion. The quiz offers ten seconds per question at [the timed route](http://localhost:5173/quiz) and no time limit at [the untimed route](http://localhost:5173/quiz?timer=off).

## TypeScript conventions

Vite 8 bundles the site. `npm run typecheck` uses the [TypeScript 7.1 compiler](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/) through the `@typescript/native` npm alias. The `typescript` alias exposes the TypeScript 6 API to [typescript-eslint](https://typescript-eslint.io/users/dependency-versions/). This follows [Microsoft’s side-by-side setup](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6-0).

[tsconfig.app.json](tsconfig.app.json) covers the browser code and data. [tsconfig.node.json](tsconfig.node.json) covers tooling and tests. Both inherit strict checking, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` from [tsconfig.json](tsconfig.json). Dependency declarations are checked too.

- Use `type` aliases, `import type` for type-only dependencies, and `T[]` or `readonly T[]` for arrays.
- Narrow unions with runtime checks. For example, [Selection](src/types/quiz.ts) pairs a skipped result with a null index and an answered result with a numeric index.
- Use `satisfies` when a literal needs validation while preserving inference. ESLint rejects type assertions, non-null assertions, explicit `any` and JavaScript source files.

## Edit content

Keep both `PL` and `EN` in localized values. Put gallery photos in [municipalityOfTrzebownisko.ts](data/municipalityOfTrzebownisko.ts) or [portfolioPhotos.ts](data/portfolioPhotos.ts). Match each caption to the image, preserve its recorded year and link the accompanying fact to a specific publication. Keep the source link separate from the caption.

In [questions.ts](data/questions.ts), list the correct answer first and provide three alternatives. The UI shuffles the options while keeping the same order and selection across language changes.

## Earlier designs

These archives show previous layouts. Open the [mockup](docs/assets/mockup.jpg) or the recorded walkthroughs for [home](docs/assets/1.gif), [portfolio](docs/assets/2.gif), [discovery](docs/assets/3.gif), [quiz](docs/assets/4.gif) and [references](docs/assets/5.gif).

## License

Proprietary. All rights reserved by Michał Krudysz.
