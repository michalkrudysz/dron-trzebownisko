# Development guide

[Project tour](../README.md) · [Earlier designs](#earlier-designs)

## Run and test

Use Node.js 24 and npm 11. If you use nvm, run `nvm install` in the project directory to select the version in [.nvmrc](../.nvmrc). In an existing checkout, start with `npm ci`. Run `npm run dev` to start Vite, then open the address it prints, usually [localhost:5173](http://localhost:5173/).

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

The site uses React 18, React Router 7 and Vite 8. The [loading screen initializer](../src/prepareLoadingScreen.ts) runs in the initial HTML to set the language and footer date before React starts. All routes share the [footer](../src/components/_footer.scss). The blue glow is half as strong away from home, including during loading.

The [loading screen](../src/utils/pageAssetsReady.ts) stays visible until fonts are ready and the browser has decoded eager images and visible thumbnails. Lazy images further down the page load as you approach them. The [quiz](../src/pages/Quiz.tsx) shows the first question before preloading the other four photos. A failed font falls back to the system font. Slow or failed loads offer a retry.

The [home carousel](../src/pages/HomePage.tsx) rotates through eight client quotes, bringing one to the top every five seconds. It shows three cards by default. When the container is wider than 61 rem and the viewport is at least 48 rem tall, a fourth card moves from the bottom to the top and fades into the next quote. Hovering over the cards or focusing one with the keyboard pauses the rotation. Behind an open letter, the cards keep changing without animation. Reduced motion disables rotation.

On the [references page](../src/pages/References.tsx), the author’s note stays in view on wide, tall screens. Phones initially show three lines. The [viewfinder](../src/utils/useRowTarget.ts) follows the pointer, keyboard focus or touch scrolling. Selecting a letter opens a [1,400-pixel-wide WebP scan](../src/utils/scanSources.ts). The original JPEG opens in a separate tab and doubles as the fallback. Each quiz question has a ten-second countdown. Opening the mobile menu pauses it until the question is visible again.

A [dialog](../src/components/Dialog.tsx) keeps its close button on the top right corner of the photo, film or letter. The [film player](../src/components/VideoModal.tsx) matches the film’s aspect ratio. During full-screen playback, the controls fade after three seconds of inactivity unless the pointer rests on them. Escape leaves full screen before it closes the film, and F switches the mode. An iPhone opens the film in the system player.

## TypeScript conventions

`npm run typecheck` uses the [TypeScript 7.1 compiler](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/) through the `@typescript/native` npm alias. The `typescript` alias exposes the TypeScript 6 API to [typescript-eslint](https://typescript-eslint.io/users/dependency-versions/). This follows [Microsoft’s side-by-side setup](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6-0).

[tsconfig.app.json](../tsconfig.app.json) covers the app and data. [tsconfig.node.json](../tsconfig.node.json) covers tooling and tests. Both inherit strict checking, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` from [tsconfig.json](../tsconfig.json). Dependency declarations are checked too.

- Use `type`, `import type` and `T[]` or `readonly T[]`.
- Narrow unions with runtime checks. [Selection](../src/types/quiz.ts) pairs a skipped result with a null index and an answered result with a numeric index.
- Use `satisfies` to check a literal while preserving inference. [ESLint](../eslint.config.ts) rejects type assertions, non-null assertions, explicit `any` and JavaScript source files.

## Edit content

- Write both languages with ordinary spaces. Pass visible copy through [typeset](../src/utils/typography.ts) to keep one-letter words, initials and units with their neighbours. Keep original strings for image alternatives, search values and links. The [home introduction](../data/homePageContent.ts) groups its closing phrase when space permits.
- The [village search](../src/components/VillageSearch.tsx) ignores case and diacritics, so `laka` matches Łąka. The [village galleries](../data/municipalityOfTrzebownisko.ts) contain 44 photographs and the [portfolio](../data/portfolioPhotos.ts) contains 50. For each [photo](../data/photos.ts), describe the image and write a distinct fact in both languages. Retain the year in the original caption even when the file name differs. Include at least one [HTTPS source](../data/source.ts). Link to the exact PDF page when possible.
- Keep the original PNG in its gallery folder. [Preview generation](../src/utils/previewSources.ts) produces WebP images at 512 and 1024 pixels. The [photo viewer](../src/components/PhotoModal.tsx) requests a full-size WebP, falls back to the original PNG and keeps the preview if neither loads. Update the counts in the [photo tests](../tests/photos.spec.ts) and [README](../README.md) when adding or removing images.
- In [questions.ts](../data/questions.ts), list the correct answer first, followed by three alternatives. The UI shuffles the options and preserves the order and selection across language changes.

## Deploy

Run `npm run build` and `npm run preview` to inspect the production build locally. Serve the contents of `dist/` at the site root, including the hidden [.htaccess](../public/.htaccess) on Apache. Upload new assets before replacing `index.html`. Keep the previous assets available so open tabs can finish navigating.

On Apache, enable `mod_rewrite` and allow `FileInfo` overrides. With `mod_headers`, browsers revalidate the HTML and cache versioned assets for a year. Vite changes the URL when the file changes. Other hosts should apply the same policy, serve `index.html` for routes such as `/discover` and return 404 for missing assets. Verify these rules on the deployment host because the Vite servers ignore `.htaccess`.

## Earlier designs

These files document the original layout. [Return to the current tour](../README.md).

[Mockup](assets/mockup.jpg) · [Home](assets/1.gif) · [Portfolio](assets/2.gif) · [Explore](assets/3.gif) · [Quiz](assets/4.gif) · [References](assets/5.gif)
