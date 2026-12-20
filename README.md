# Dron Trzebownisko

[![Trzebownisko from above. The footbridge over the Wisłok in Terliczka, the church in Stobierna and the exhibition centre in Jasionka.](docs/showcase/en/cover.jpg)](docs/showcase/dron-trzebownisko.mp4?raw=true)

[**Download MP4 · 2:48**](docs/showcase/dron-trzebownisko.mp4?raw=true)  [GIF tour · 0:35](docs/showcase/en/tour.gif?raw=true)<br>
[Desktop stills](docs/showcase/en/overview.jpg?raw=true)  [Mobile stills](docs/showcase/en/mobile.jpg?raw=true)  [Setup](#run-locally)

I’m Michał Krudysz. From 2017 to 2021, I photographed and filmed the villages around Trzebownisko in south-eastern Poland. From directly above, the [footbridge in Terliczka](src/assets/municipality-of-trzebownisko/terliczka/footbridge-2019.png) becomes a single line between the wooded banks of the Wisłok.

**94 photographs** · **6 films** · **9 villages** · **8 letters of reference**

## From JavaScript to TypeScript

I built a JavaScript version of this portfolio in 2024 while learning React and SCSS. When I returned to the project in 2026, I moved the React components, gallery data and quiz logic to **strict TypeScript**. I kept my original SCSS as the foundation for the new layouts, along with two animations I learned to make back then. [“Hello!” tilts](src/pages/HomePage.module.scss) as the home page opens, and the [mobile menu slides in from the right](src/components/Header.module.scss).

## Desktop tour

### 01 · Home

When the window is wide and tall enough, four cards sit beside my introduction. Every five seconds, a new quote comes to the top. Hover over the cards or move keyboard focus to one of them to pause the rotation.

![The blue greeting tilts while a new quote joins the four cards beside it.](docs/showcase/en/home.gif)

[Home on desktop](docs/showcase/en/home-desktop.gif?raw=true)  [Home on mobile](docs/showcase/en/home-phone.gif?raw=true)

### 02 · Photography

Off the coast of Cyprus, waves break over the wreck of *Dimitrios II*. The next photograph looks straight into the hold. Further down the gallery, a footbridge in Rzeszów forms a circle of light above a busy junction.

![Two aerial views of the shipwreck off Paphos and the circular footbridge in Rzeszów at night.](docs/showcase/en/portfolio.gif)

[Photography on desktop](docs/showcase/en/portfolio-desktop.gif?raw=true)  [Photography on mobile](docs/showcase/en/portfolio-phone.gif?raw=true)

### 03 · Films

My editing timeline sits above two wedding films. Watch the wide shot of Marzena and Szczepan at dusk, then open the showreel in full screen. As the controls fade, the cables of the Tadeusz Mazowiecki Bridge fill the frame.

![The editing timeline, a wide wedding shot and a night flight over the illuminated bridge in Rzeszów.](docs/showcase/en/films.gif)

[Films on desktop](docs/showcase/en/films-desktop.gif?raw=true)  [Films on mobile](docs/showcase/en/films-phone.gif?raw=true)

### 04 · References

A viewfinder follows the pointer or keyboard focus. On a phone, it moves as you scroll. Choose a quote to read the original letter in Polish, then open the scan in a separate tab for a closer look.

![The viewfinder frames the quote from Waran Regały and its signed letter slides into view from above.](docs/showcase/en/references.gif)

[References on desktop](docs/showcase/en/references-desktop.gif?raw=true)  [References on mobile](docs/showcase/en/references-phone.gif?raw=true)

### 05 · Village galleries

Type `laka` in **Find a place** to find Łąka without a Polish keyboard. Choose Jasionka to narrow the gallery from 44 photographs to six. Move from the airport terminal to the glass dome next door. Each photo has its own story and a link to the source.

![The search finds Łąka. The Jasionka gallery shows the airport terminal and the Exhibition and Congress Centre.](docs/showcase/en/discover.gif)

[Villages on desktop](docs/showcase/en/discover-desktop.gif?raw=true)  [Villages on mobile](docs/showcase/en/discover-phone.gif?raw=true)

### 06 · Jasionka quiz

Recognise that dome? It appears in the first of five questions. You have ten seconds for each one. Open **Answers and sources** after the last question to check the details behind each answer.

![Five correct answers turn green. The results show a perfect score and links to the sources.](docs/showcase/en/quiz.gif)

[Quiz on desktop](docs/showcase/en/quiz-desktop.gif?raw=true)  [Quiz on mobile](docs/showcase/en/quiz-phone.gif?raw=true)

## On mobile

The mobile chapters begin at **2:15** in the [full film](docs/showcase/dron-trzebownisko.mp4?raw=true). Swipe across a photograph to change the view, or use the arrows below it. On a large screen the arrows sit on either side of the image.

[![Six phone screens showing the home page, photography, film player, references, Jasionka gallery and quiz.](docs/showcase/en/mobile.jpg)](docs/showcase/en/mobile.jpg?raw=true)

## Run locally

The site uses React 18, React Router 7, TypeScript, Vite 8 and SCSS. Use Node.js 24 and npm 11.

```sh
git clone --branch dev https://github.com/michalkrudysz/dron-trzebownisko.git
cd dron-trzebownisko
npm ci
npm run dev
```

Open the address printed by Vite, usually [localhost:5173](http://localhost:5173/). The site is available in English and Polish. The [development guide](docs/development.md) covers testing, editing the galleries and deployment.

© Michał Krudysz. All rights reserved.
