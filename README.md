# DronTrzebownisko.pl Interactive Portfolio

## Project Overview

DronTrzebownisko is an interactive web application showcasing drone photography, video editing, and videography services. It presents a comprehensive portfolio through dynamic references, personalized modals, and galleries of photos and videos. The application features location-based content filtering, multilingual support, and an interactive quiz about the Trzebownisko municipality.

## Technology Stack

### Core Technologies
- **TypeScript 7** - Strict type checking for the application, content, tooling and tests
- **React 18** - User interface components written in TSX
- **React Router 6** - For client-side routing
- **Vite** - Modern build tool and development server
- **SCSS/Sass** - CSS preprocessor for styling
- **Context API** - For state management (e.g., language settings)

### Dependencies
- `react-dom` - React rendering for web browsers
- `react-helmet` - For managing document head metadata
- `react-lazy-load-image-component` - For efficient image loading
- `react-lazyload` - For component lazy loading
- `react-router-dom` - For routing implementation
- `react-select` - For enhanced select components
- `react-window` - For efficient rendering of large lists

### Development Tools
- **ESLint** and **typescript-eslint** - Type-aware linting and React checks
- **Playwright** - Browser regression tests against a production build
- **Sass** - For SCSS compilation
- **File-loader** - For loading static assets

## Project Structure

```
dron-trzebownisko/
│
├── public/              # Public static assets
├── src/                 # Source code
│   ├── assets/          # Images, videos, icons
│   ├── components/      # Reusable components
│   ├── pages/           # Page components
│   ├── store/           # State management
│   │   └── language/    # Language context
│   ├── types/           # Shared UI types
│   ├── utils/           # Utility functions
│   └── main.tsx         # Application entry point
│
├── data/                # Typed content and data models
├── tests/               # Playwright tests
└── docs/                # Documentation and assets
```

## Features

- **Dynamic References** - The homepage rotates three references every 2.5 seconds. Click one to open its document.
- **Language Switching** - Toggle between Polish and English interfaces with localStorage persistence
- **Custom Video Players** - Feature-rich video players with play/pause, timeline scrubbing, skip controls, and progress tracking
- **Location-based Content Filtering** - Filter photo gallery by specific locations
- **Interactive Quiz** - Educational quiz about Trzebownisko with timed questions, answer validation, and final score summary
- **Loading Animation** - Animated drone with spinning propellers during content loading
- **Responsive Design** - Optimized for various devices and screen sizes
- **Dynamic Content Loading** - All content loaded from external data files for easy updates

## Screenshots

### Website Mockup
![Website mockup](docs/assets/mockup.jpg "Website mockup")

### Features Demonstration

#### Homepage
![Homepage](docs/assets/1.gif "Homepage")

#### Portfolio Page
![Portfolio page](docs/assets/2.gif "Portfolio page")

#### Content Filtering
![Content filtering and municipality tour page](docs/assets/3.gif "Content filtering and municipality tour page")

#### Quiz Page
![Quiz page](docs/assets/4.gif "Quiz page")

#### References Page
![References page](docs/assets/5.gif "References page")

## Installation and Setup

### Prerequisites

The project has been tested with Node.js 24 LTS and npm 11.

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/michalkrudysz/dron-trzebownisko.git
   cd dron-trzebownisko
   git switch dev
   ```

2. **Install dependencies**
   ```bash
   npm ci
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173/`

4. **Build for production**
   ```bash
   npm run build
   ```
   Production files will be generated in the `dist/` directory

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Development Guide

### Available Scripts

- `npm run dev` - Start development server
- `npm run typecheck` - Check the browser and tooling projects with `tsc -b`
- `npm run build` - Type-check both projects and bundle the app with Vite
- `npm run lint` - Run type-aware ESLint checks with zero warnings allowed
- `npm test` - Build the app and run browser regression tests
- `npm run preview` - Preview production build

### TypeScript conventions

`tsconfig.app.json` covers `src/` and `data/`. `tsconfig.node.json` covers the tool configuration files and browser tests. Both inherit `strict`, `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes` from `tsconfig.json`.

The browser project uses `skipLibCheck` because React Router 6.23.1 has conflicting declarations for optional route properties. TypeScript still checks how application code uses those types.

Use `T[]` or `readonly T[]` for arrays and narrow unions before accessing variant-specific fields. For example, `UserAnswer` is `string | null`, where `null` records a skipped question. ESLint rejects type assertions, non-null assertions and explicit `any`.

The [TypeScript compatibility setup](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6-0) gives `tsc` the TypeScript 7 compiler and provides the TypeScript 6 API to [typescript-eslint](https://typescript-eslint.io/users/dependency-versions/).

### Browser tests

Install the Chromium headless shell once after `npm ci`, then run the suite.

```bash
npx playwright install --only-shell chromium
npm test
```

Playwright starts its own preview server on `127.0.0.1:4173`. Leave that port free. The tests cover language persistence, references, mobile navigation, location filtering, photo and video controls, and timed quiz scoring.

### Content Management

Edit the TypeScript modules in `data/` to update content and media imports. Run `npm run typecheck` after changing a data structure. The first entry in each quiz answer list is the correct choice.

### Adding Translations

The `Language` union in `data/language.ts` defines the supported language codes. Provide both Polish and English entries in localized content. `src/store/language/LanguageProvider.tsx` persists the language. Components read it with `useLanguage()` from `src/store/language/languageContext.ts`.

### Component Structure

Components follow a modular structure with scoped SCSS modules to avoid style conflicts.

## Author

Michał Krudysz

## License

Proprietary - All rights reserved
