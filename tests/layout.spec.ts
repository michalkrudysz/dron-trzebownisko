import { expect, test, type Locator, type Page } from "@playwright/test";
import { holdRequests } from "./holdRequests.ts";
import { expectNoOverflow } from "./expectNoOverflow.ts";

async function bounds(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error(`Missing layout box for ${locator.toString()}`);
  return box;
}

// The ring drawn inside a round control, which is smaller than its tap area.
function ring(control: Locator) {
  return control.evaluate((element) => {
    const style = getComputedStyle(element, "::before");
    return { width: parseFloat(style.width), fill: style.backgroundColor };
  });
}

// The names in view once the queue has stepped a number of times.
function inViewAfter(queue: string[], shown: number, steps: number) {
  return Array.from(
    { length: shown },
    (_, place) => queue.at((place - steps) % queue.length) ?? ""
  );
}

// Holds every view transition at its first frame, so its parts can be read.
function holdTransitions(page: Page) {
  return page.addStyleTag({
    content:
      "::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation-play-state: paused !important; }",
  });
}

function transitionParts(page: Page) {
  return page.evaluate(() =>
    [
      ...new Set(
        document
          .getAnimations()
          .flatMap(({ effect }) =>
            effect instanceof KeyframeEffect && effect.pseudoElement
              ? [effect.pseudoElement]
              : []
          )
      ),
    ].sort()
  );
}

test("keeps the language and mobile navigation usable after resizing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 431, height: 932 });
  await page.goto("/");
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  const toggle = page.getByRole("button", { name: "Main menu" });
  await toggle.click();
  const nav = page.getByRole("navigation");
  await expect(nav.getByRole("link")).toHaveCount(4);
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(nav).toBeHidden();
  await toggle.click();
  const portfolio = nav.getByRole("link", { name: "Portfolio" });
  await portfolio.focus();
  await expect(portfolio).toBeFocused();
  await page.setViewportSize({ width: 1148, height: 992 });
  await expect(toggle).toBeHidden();
  await expect(
    page.locator("button[aria-controls=navigation]")
  ).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toHaveCount(1);
  await expect(portfolio).toBeFocused();
  await expect(page.getByRole("heading", { name: /Hello!/ })).toBeVisible();

  await page.setViewportSize({ width: 844, height: 390 });
  await expect(nav).toBeHidden();
  await expect(toggle).toBeFocused();
  await page.setViewportSize({ width: 1148, height: 992 });
  await expect(nav.getByRole("link", { name: "Home" })).toBeFocused();
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(toggle).toBeFocused();
  await toggle.click();
  const discover = nav.getByRole("link", { name: "Explore the Municipality" });
  await expect(discover).toBeInViewport({ ratio: 1 });
  await discover.click();
  await expect(page).toHaveURL(/\/discover$/);
  await expect(page.getByRole("combobox")).toBeVisible();
});

test("slides the mobile menu in from the right without shifting the header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu główne" });
  await expect(menu).toBeVisible();
  const original = await bounds(menu);
  await page.addStyleTag({
    content: "#navigation { animation-play-state: paused; }",
  });
  await menu.click();
  const navigation = page.getByRole("navigation");
  await expect(page.locator("main")).toBeHidden();
  await expect(page.locator("#root footer")).toBeHidden();
  expect(await bounds(menu)).toEqual(original);
  const slide = await navigation.evaluate((nav) => {
    const [animation] = nav.getAnimations();
    if (!animation?.effect) throw new Error("Missing menu animation");
    const { duration } = animation.effect.getTiming();
    const offsets = [0, 250, 500].map((time) => {
      animation.currentTime = time;
      return Math.round(nav.getBoundingClientRect().left);
    });
    return { duration, offsets };
  });
  expect(slide).toEqual({ duration: 500, offsets: [390, 123, 0] });
  await expectNoOverflow(page);
  await navigation.getByRole("link", { name: "Portfolio" }).click();
  await expect(page).toHaveURL(/\/portfolio$/);
  await expect(navigation).toBeHidden();
  await expect(page.getByRole("main")).toBeVisible();

  await page.emulateMedia({ reducedMotion: "reduce" });
  await menu.click();
  await expect(navigation).toBeInViewport({ ratio: 1 });
  expect(await navigation.evaluate((nav) => nav.getAnimations().length)).toBe(
    0
  );
  await menu.click();
  await expect(navigation).toBeHidden();
});

test("centres the footer below all cards and keeps the welcome text readable", async ({
  page,
}) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { name: /Cześć!/ });
  await expect(heading).toBeVisible();
  await page.evaluate(() => document.fonts.ready);

  for (const [width, height] of [
    [1148, 992],
    [1440, 900],
    [1280, 800],
    [1366, 768],
    [1280, 720],
    [1518, 700],
    [1366, 625],
    [1280, 600],
    [1280, 540],
    [844, 390],
    [431, 932],
    [320, 568],
  ] satisfies [number, number][]) {
    await page.setViewportSize({ width, height });
    await expectNoOverflow(page);
    const footer = await bounds(page.locator("#root footer"));
    expect(Math.abs(footer.x + footer.width / 2 - width / 2)).toBeLessThan(1);
    expect(footer.y + footer.height).toBeGreaterThanOrEqual(height - 1);
    if (width >= 1100)
      expect(footer.y + footer.height).toBeLessThanOrEqual(height + 1);
    const cards = page.getByRole("listitem").locator("img");
    // A tall two-column window has room for a fourth card.
    await expect(cards).toHaveCount(width >= 1100 && height >= 768 ? 4 : 3);
    if (width >= 1100) {
      const first = await bounds(cards.first().locator("../.."));
      const second = await bounds(cards.nth(1).locator("../.."));
      expect(second.x - first.x).toBeGreaterThan(120);
    }
    let lastBottom = 0;
    for (const logo of await cards.all()) {
      const card = await bounds(logo.locator("../.."));
      expect(card.x).toBeGreaterThanOrEqual(0);
      expect(card.x + card.width).toBeLessThanOrEqual(width);
      expect(card.y).toBeGreaterThan(lastBottom);
      lastBottom = card.y + card.height;
    }
    expect(footer.y).toBeGreaterThanOrEqual(lastBottom);
  }
});

test("keeps the footer layout and softens its glow away from home", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const footer = page.getByRole("contentinfo");
  const main = page.getByRole("main");
  const appearance = () =>
    footer.evaluate((element) => {
      const text = getComputedStyle(element);
      const glow = getComputedStyle(element, "::before");
      return {
        label: element.textContent,
        font: text.font,
        color: text.color,
        padding: text.padding,
        spacing: text.letterSpacing,
        gradient: glow.backgroundImage,
        height: glow.height,
        opacity: glow.opacity,
      };
    });

  for (const [width, height] of [
    [1366, 625],
    [390, 844],
    [844, 390],
  ] satisfies [number, number][]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(main).toBeVisible();
    await expect(footer).toHaveText(/^©\u00a02017–\d{4} Michał\u00a0Krudysz$/u);
    const home = await appearance();
    expect(home.opacity).toBe(width === 1366 ? "1" : "0.45");
    for (const path of ["/portfolio", "/references", "/discover", "/quiz"]) {
      await page.goto(path);
      await expect(main).toBeVisible();
      await expect(footer).toHaveCount(1);
      expect(await appearance()).toEqual({
        ...home,
        opacity: String(Number(home.opacity) / 2),
      });
      await footer.evaluate((element) =>
        element.scrollIntoView({ block: "end" })
      );
      const content = await bounds(main);
      const box = await bounds(footer);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(content.y + content.height - 1);
      // The document scrolls to whole pixels, while line boxes are fractional.
      expect(Math.abs(box.y + box.height - height)).toBeLessThanOrEqual(1);
      await expectNoOverflow(page);
    }
  }
});

test("keeps the blue glow visible after the home entrance animation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 625 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const footer = page.locator("#root footer");
  await expect(footer).toBeInViewport({ ratio: 1 });
  // The entrance starts once the loader hands over to the page.
  await expect(page.getByRole("main")).toBeVisible();
  await page.locator("#root").evaluate(async (root) => {
    await Promise.all(
      root.getAnimations().map((animation) => animation.finished)
    );
  });
  // A negative stacking level used to put the glow behind the page background.
  const pixel = await page.screenshot({
    clip: { x: 683, y: 622, width: 1, height: 1 },
  });
  const blue = await page.evaluate(async (png) => {
    const image = new Image();
    image.src = "data:image/png;base64," + png;
    await image.decode();
    const context = document.createElement("canvas").getContext("2d");
    if (!context) throw new Error("Missing canvas context");
    context.drawImage(image, 0, 0);
    return context.getImageData(0, 0, 1, 1).data[2];
  }, pixel.toString("base64"));
  expect(blue).toBeGreaterThan(100);
});

test("keeps the document and its close button inside the viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 820, height: 1180 });
  await page.goto("/references");
  const reference = page.getByRole("button", { name: /Waran Regały/ });
  await reference.click();
  const dialog = page.getByRole("dialog", { name: "Waran Regały" });
  const close = dialog.getByRole("button", { name: "Zamknij" });
  await expect(close).toBeFocused();
  for (const [width, height] of [
    [820, 1180],
    [440, 956],
    [320, 568],
    [667, 375],
  ] satisfies [number, number][]) {
    await page.setViewportSize({ width, height });
    await expect(close).toBeInViewport({ ratio: 1 });
    await expect(
      dialog.getByRole("img", { name: "Skan referencji · Waran Regały" })
    ).toBeInViewport({ ratio: 1 });
    await close.click({ trial: true });
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(reference).toBeFocused();
  await reference.click();
  const documentLink = dialog.getByRole("link", { name: /Otwórz dokument/ });
  // The dialog shows a WebP sized for the screen and links to the original.
  await expect(documentLink).toHaveAttribute(
    "href",
    /waran-reference-.{8}\.jpg$/
  );
  await expect(documentLink.getByRole("img")).toHaveAttribute(
    "src",
    /waran-reference-.{8}\.webp$/
  );
  await expect(documentLink).toHaveAttribute("target", "_blank");
  await expect(dialog).toHaveText("");
  await page.setViewportSize({ width: 320, height: 480 });
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  await expect(documentLink).toBeInViewport({ ratio: 0.99 });
  await expect
    .poll(async () => (await bounds(documentLink.locator("img"))).y)
    .toBeGreaterThanOrEqual(
      (await bounds(close)).y + (await bounds(close)).height
    );
  await dialog.click({ position: { x: 4, y: 150 } });
  await expect(dialog).toHaveCount(0);
});

test("keeps the close button on the top right corner of each frame", async ({
  page,
}) => {
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "Zamknij" });
  const sizes = [
    [1440, 900],
    [1280, 650],
    [390, 844],
    [844, 390],
  ] satisfies [number, number][];

  // The ring is drawn smaller than the button. Its edge meets the edge of the
  // frame, and the button rests just above the frame.
  async function expectOnCorner(frame: Locator) {
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const [button, box, drawn] = await Promise.all([
        bounds(close),
        bounds(frame),
        ring(close),
      ]);
      expect(drawn.width).toBeLessThan(button.width);
      const edge = button.x + button.width - (button.width - drawn.width) / 2;
      expect(Math.abs(edge - (box.x + box.width))).toBeLessThanOrEqual(1);
      const lift = box.y - (button.y + button.height);
      expect(lift).toBeGreaterThanOrEqual(0);
      expect(lift).toBeLessThanOrEqual(12);
    }
  }

  await page.goto("/portfolio");
  await page
    .locator("main section")
    .first()
    .locator("button[aria-haspopup=dialog]")
    .click();
  await expectOnCorner(dialog.locator("figure"));
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Odtwórz Film korporacyjny" }).click();
  await expectOnCorner(dialog.locator("video"));
  await page.keyboard.press("Escape");

  // The letter holds its frame while the scan loads, so the button stays put.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/references");
  const scan = await holdRequests(page, /waran-reference[^/]*\.webp$/);
  await page.getByRole("button", { name: /Waran Regały/ }).click();
  await scan.requested;
  await expect(dialog.getByRole("status")).toBeVisible();
  const waiting = await bounds(close);
  scan.release();
  const letter = dialog.getByRole("link");
  await expect(letter).toBeVisible();
  const shown = await bounds(close);
  expect(Math.abs(shown.x - waiting.x)).toBeLessThanOrEqual(1);
  expect(Math.abs(shown.y - waiting.y)).toBeLessThanOrEqual(1);
  await expectOnCorner(letter);
});

test("loads reference scans on demand and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  const scans: string[] = [];
  page.on("request", (request) => {
    if (
      request.url().includes("-reference") &&
      /\.(?:webp|jpg)$/.test(request.url())
    ) {
      scans.push(request.url());
    }
  });
  await page.goto("/");
  const cards = page.getByRole("listitem").locator("strong");
  await expect(cards).toHaveCount(4);
  const original = await cards.allTextContents();
  await page.clock.runFor(10000);
  await expect(cards).toHaveText(original);
  expect(scans).toHaveLength(0);
  await page.getByRole("listitem").first().getByRole("button").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect.poll(() => scans.length).toBe(1);
  await page.keyboard.press("Escape");
  await expect(cards).toHaveText(original);
});

test("steps the home references through one queue and holds them under keyboard focus", async ({
  page,
  browserName,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  const cards = page.getByRole("listitem").locator("strong");
  await expect(cards).toHaveText([
    "Urząd Gminy Trzebownisko",
    "Waran Regały",
    "Innoreg Sp. z o.o.",
  ]);
  await expect(page.getByRole("main").getByRole("button")).toHaveCount(3);
  // The queue holds every reference in the order of the references page.
  const items = page.locator("main li");
  const queue = await items.locator("strong").allTextContents();
  expect(new Set(queue).size).toBe(8);
  const size = queue.length;
  const inView = (steps: number) => inViewAfter(queue, 3, steps);
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 500))
  );
  const footer = page.locator("#root footer");
  const initialY = (await bounds(footer)).y;

  // A step moves the first card to the second place, the second to the third
  // and brings the next reference to the top. Eight steps come full circle.
  let steps = 0;
  while (steps < size) {
    await page.clock.runFor(5000);
    await expect(cards).toHaveText(inView(++steps));
    expect((await bounds(footer)).y).toBeCloseTo(initialY, 1);
  }
  await expect(cards).toHaveText(queue.slice(0, 3));

  // Where the browser can animate the step, four cards turn together: the
  // next one turns in, two change places and the last one turns out.
  if (await page.evaluate(() => "startViewTransition" in document)) {
    const names = await items.evaluateAll((cardItems) =>
      cardItems.map((item) =>
        item instanceof HTMLElement ? item.style.viewTransitionName : ""
      )
    );
    // Only the three cards in view and the last in the queue take part.
    const named = names.filter(Boolean);
    expect(named).toEqual([...names.slice(0, 3), names.at(-1)]);
    const hold = await holdTransitions(page);
    await page.clock.runFor(5000);
    await expect(cards).toHaveText(inView(++steps));
    await expect
      .poll(() => transitionParts(page))
      .toEqual(
        [
          ...named.map((name, place) =>
            place === 2
              ? `::view-transition-old(${name})`
              : `::view-transition-group(${name})`
          ),
          `::view-transition-new(${named.at(-1) ?? ""})`,
        ].sort()
      );
    await hold.evaluate((style) => {
      if (style instanceof Element) style.remove();
    });
  }

  // An open reference leaves the carousel turning behind it, and closing it
  // does not stop the carousel either.
  const shown = async () =>
    (await items.locator("strong").allTextContents()).slice(0, 3);
  await page.locator("main button").first().click();
  const close = page
    .getByRole("dialog")
    .getByRole("button", { name: "Zamknij" });
  await expect(close).toBeVisible();
  await page.clock.runFor(5000);
  await expect.poll(shown).toEqual(inView(++steps));
  await close.click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.mouse.move(0, 0);
  await page.clock.runFor(5000);
  await expect(cards).toHaveText(inView(++steps));

  // Keyboard focus on a card holds the turn for as long as it stays there.
  await page.locator("main a").last().focus();
  const tab =
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab";
  await page.keyboard.press(tab);
  await expect(page.locator("main button").first()).toBeFocused();
  await page.clock.runFor(15000);
  // Another step would start within a frame.
  await page.waitForTimeout(250);
  await expect(cards).toHaveText(inView(steps));
  await page.keyboard.press(`Shift+${tab}`);
  await page.clock.runFor(5000);
  await expect(cards).toHaveText(inView(steps + 1));
});

test("turns four home references in a circle on a tall desktop window", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.clock.install();
  await page.goto("/");
  const cards = page.getByRole("listitem").locator("strong");
  await expect(cards).toHaveCount(4);
  const queue = await page.locator("main li strong").allTextContents();
  const size = queue.length;
  const inView = (steps: number) => inViewAfter(queue, 4, steps);
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 500))
  );
  const supported = await page.evaluate(
    () => "startViewTransition" in document
  );
  if (supported) await holdTransitions(page);
  await page.clock.runFor(5000);
  await expect(cards).toHaveText(inView(1));
  // Three cards step down and one image carries the last place back to the
  // first, where the next reference takes over.
  if (supported)
    await expect
      .poll(() => transitionParts(page))
      .toEqual([
        "::view-transition-group(reference-0)",
        "::view-transition-group(reference-1)",
        "::view-transition-group(reference-2)",
        "::view-transition-group(reference-wrap)",
        "::view-transition-new(reference-wrap)",
        "::view-transition-old(reference-wrap)",
      ]);
  for (let steps = 2; steps <= size; steps++) {
    await page.clock.runFor(5000);
    await expect(cards).toHaveText(inView(steps));
  }

  // A low window goes back to three cards.
  await page.setViewportSize({ width: 1366, height: 625 });
  await expect(cards).toHaveCount(3);
});

test("keeps a village filter through the menu and clears it without a reload", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/discover");
  const search = page.getByRole("combobox");
  await search.fill("Wolka");
  await page.getByRole("option", { name: "Wólka Podleśna" }).click();
  const village = page.getByRole("heading", { name: "Wólka Podleśna" });
  await expect(village).toBeVisible();
  await expect(page.locator("ol > li")).toHaveCount(1);
  await expectNoOverflow(page);
  await page.getByRole("button", { name: "Menu główne" }).click();
  await page.keyboard.press("Escape");
  await expect(village).toBeVisible();
  await search.press("Backspace");
  await expect(page.locator("ol > li")).toHaveCount(9);
  await search.click();
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(page.getByRole("listbox")).toBeHidden();
  await expectNoOverflow(page);
});

test("keeps the photo visible while scrolling the caption in landscape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.goto("/discover");
  await page.locator("ol > li").first().getByRole("button").nth(4).click();
  const modal = page.getByRole("dialog");
  const image = modal.locator("figure img");
  await expect(image).toBeInViewport({ ratio: 0.99 });
  await modal.getByRole("link").first().scrollIntoViewIfNeeded();
  await expect(image).toBeInViewport({ ratio: 0.99 });
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  expect((await bounds(image)).width).toBeGreaterThan(200);
  await modal.getByRole("link").first().scrollIntoViewIfNeeded();
  await expect(image).toBeInViewport({ ratio: 0.99 });
  await expect(modal.getByRole("button", { name: "Zamknij" })).toBeInViewport({
    ratio: 1,
  });
  await page.keyboard.press("Escape");
  await expect(modal).toHaveCount(0);
});

test("shows the start of the caption below a photo on short phones", async ({
  page,
}) => {
  await page.setViewportSize({ width: 480, height: 320 });
  await page.goto("/portfolio");
  await page.locator("main button[aria-haspopup=dialog]").first().click();
  const dialog = page.getByRole("dialog");
  const title = dialog.getByRole("heading", { level: 2 });
  for (const size of [100, 200]) {
    await page.addStyleTag({ content: `html { font-size: ${size}% }` });
    await expect(dialog.locator("figure img")).toBeInViewport({ ratio: 0.99 });
    const frame = await bounds(dialog.locator("figure"));
    const text = await bounds(title);
    const line = await title.evaluate((el) =>
      parseFloat(getComputedStyle(el).lineHeight)
    );
    expect(text.y + line).toBeLessThanOrEqual(frame.y + frame.height);
    await expectNoOverflow(page);
  }
  const last = dialog.getByRole("link").last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport({ ratio: 1 });
});

test("keeps the carousel between its gutters after rotation", async ({
  page,
}) => {
  await page.goto("/portfolio");
  for (const [width, height] of [
    [320, 568],
    [431, 932],
    [768, 1024],
    [844, 390],
    [1148, 992],
  ] satisfies [number, number][]) {
    await page.setViewportSize({ width, height });
    const preview = page
      .locator("section")
      .first()
      .locator("button[aria-haspopup=dialog]");
    await expect(preview).toBeInViewport({ ratio: 0.99 });
    const left = page.getByRole("button", { name: "Poprzednie zdjęcie" });
    const right = page.getByRole("button", { name: "Następne zdjęcie" });
    for (const button of [left, right]) {
      await expect(button).toBeInViewport({ ratio: 1 });
      const box = await bounds(button);
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
    }
  }
});

test("keeps focused carousel arrows on screen with enlarged landscape text", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 927, height: 300 });
  await page.goto("/portfolio");
  const intro = page.locator("main section").first();
  const open = intro.locator("button[aria-haspopup=dialog]");
  await expect(open).toBeVisible();
  const tab =
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab";
  for (const zoom of [150, 200]) {
    await page.evaluate((size) => {
      document.documentElement.style.fontSize = `${size}%`;
      window.scrollTo(0, 600);
    }, zoom);
    await open.focus();
    for (const name of ["Poprzednie zdjęcie", "Następne zdjęcie"]) {
      await page.keyboard.press(tab);
      const arrow = intro.getByRole("button", { name });
      await expect(arrow).toBeFocused();
      await expect(arrow).toBeInViewport({ ratio: 0.99 });
    }
  }
});

test.describe("touch video", () => {
  test.use({ hasTouch: true });
  test("plays every English clip with separate touch controls on a narrow phone", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto("/portfolio");
    await page.getByRole("button", { name: "English" }).tap();
    const previews = page.getByRole("button", { name: /^Play / });
    await expect(previews).toHaveCount(6);
    await expectNoOverflow(page);

    for (const preview of await previews.all()) {
      await preview.scrollIntoViewIfNeeded();
      await expect(preview).toBeInViewport({ ratio: 0.99 });
      const box = await bounds(preview);
      expect(box.width).toBeGreaterThan(250);
      await preview.tap();
      const modal = page.getByRole("dialog");
      const video = modal.locator("video");
      await expect(video).toHaveJSProperty("paused", false);
      await expect
        .poll(() =>
          video.evaluate((el) =>
            el instanceof HTMLVideoElement ? el.duration : 0
          )
        )
        .toBeGreaterThan(0);
      const slider = modal.getByRole("slider");
      await slider.tap();
      await expect
        .poll(() =>
          video.evaluate((el) =>
            el instanceof HTMLVideoElement ? el.currentTime / el.duration : 0
          )
        )
        .toBeGreaterThan(0.35);
      await expect(video).toHaveJSProperty("paused", false);
      await modal.getByRole("button", { name: "Close" }).tap();
    }
    await page.setViewportSize({ width: 844, height: 390 });
    await previews.first().tap();
    const dialog = page.getByRole("dialog");
    await expect(dialog.locator("video")).toBeInViewport({ ratio: 0.99 });
    await expect(dialog.getByRole("slider")).toBeInViewport({ ratio: 1 });
    for (const control of await dialog.getByRole("button").all()) {
      await expect(control).toBeInViewport({ ratio: 1 });
      await control.tap({ trial: true });
    }
  });
});

test("fits the player into narrow and short windows with double-size text", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/portfolio");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  await page
    .getByRole("button", { name: /^Odtwórz / })
    .first()
    .click();
  const dialog = page.getByRole("dialog");
  const video = dialog.locator("video");

  for (const [width, height] of [
    [320, 568],
    [480, 320],
    [844, 390],
  ] satisfies [number, number][]) {
    await page.setViewportSize({ width, height });
    await expect(video).toBeInViewport({ ratio: 0.99 });
    expect((await bounds(video)).height).toBeGreaterThan(80);
    const slider = dialog.getByRole("slider");
    await expect(slider).toBeInViewport({ ratio: 1 });
    expect((await bounds(slider)).width).toBeGreaterThan(64);
    for (const button of await dialog.getByRole("button").all()) {
      await expect(button).toBeInViewport({ ratio: 1 });
      await button.click({ trial: true });
    }
    await expectNoOverflow(page);
  }
});

test("shapes the player to its film and keeps the controls on one row", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 650 });
  await page.goto("/portfolio");
  const dialog = page.getByRole("dialog");
  for (const [clip, proportions] of [
    ["Film korporacyjny", 16 / 9],
    ["Marzena i Szczepan", 64 / 27],
  ] satisfies [string, number][]) {
    await page.getByRole("button", { name: `Odtwórz ${clip}` }).click();
    const film = await bounds(dialog.locator("video"));
    expect(film.width / film.height).toBeCloseTo(proportions, 1);
    await expect(dialog.locator("video")).toBeInViewport({ ratio: 1 });

    // Only playing keeps a solid button. Back and forward are drawn as rings
    // on the same line as the timeline.
    const slider = await bounds(dialog.getByRole("slider"));
    const middle = slider.y + slider.height / 2;
    const play = dialog.getByRole("button", { name: /^(Pauza|Odtwórz)$/ });
    const back = dialog.getByRole("button", { name: "Cofnij o 10 sekund" });
    for (const button of [back, play]) {
      const box = await bounds(button);
      expect(Math.abs(box.y + box.height / 2 - middle)).toBeLessThanOrEqual(1);
      expect(box.width).toBeGreaterThanOrEqual(44);
    }
    const [quiet, solid] = await Promise.all([ring(back), ring(play)]);
    expect(quiet.width).toBeLessThan(solid.width);
    expect(quiet.fill).not.toBe(solid.fill);
    await page.keyboard.press("Escape");
  }
});

test("keeps quiz controls and scores reachable in short and narrow viewports", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/quiz");
  await expect(page.getByRole("progressbar")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 500))
  );

  for (let index = 0; index <= 5; index++) {
    for (const [width, height] of [
      [320, 480],
      [320, 568],
      [320, 609],
      [337, 610],
      [390, 657],
      [480, 320],
      [543, 320],
      [544, 320],
      [568, 320],
      [844, 390],
    ] satisfies [number, number][]) {
      await page.setViewportSize({ width, height });
      const buttons = page.getByRole("main").getByRole("button");
      await expect(buttons).toHaveCount(index === 5 ? 1 : 4);
      await expectNoOverflow(page);
      for (const button of await buttons.all()) {
        const box = await bounds(button);
        // Firefox can report 43.99998 CSS pixels for a 44px button.
        expect(Number(box.height.toFixed(3))).toBeGreaterThanOrEqual(44);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y + box.height).toBeLessThanOrEqual(height);
      }
    }
    if (index < 5) await page.clock.runFor(13000);
  }
});

test("loads small previews and opens the full frame only on request", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const requests = new Set<string>();
  page.on("request", (request) => {
    if (request.resourceType() === "image") requests.add(request.url());
  });

  async function expectPreview(image: Locator) {
    const { original, selected } = await image.evaluate(async (img) => {
      if (!(img instanceof HTMLImageElement))
        throw new Error("Missing preview");
      await img.decode();
      return { original: img.src, selected: img.currentSrc };
    });

    expect(selected).toMatch(/\.webp$/);
    expect(requests.has(original)).toBe(false);
    return { original, selected };
  }

  await page.goto("/quiz");
  await expectPreview(page.getByRole("main").getByRole("img"));

  for (const path of ["/discover", "/portfolio"]) {
    await page.goto(path);
    const preview = page.locator("main button[aria-haspopup=dialog]").first();
    const { original, selected } = await expectPreview(preview.locator("img"));
    const image = page.getByRole("dialog").locator("figure img");
    // Every frame of this photo except the cached preview: the full WebP and
    // the original PNG.
    // Built files end in a dash and an eight-character hash.
    const stem = new URL(original).pathname.replace(/-.{8}\.png$/, "");
    const name = new RegExp(`^[^?]*${stem}-.{8}\\.(?:webp|png)$`);
    const unavailable = (types: RegExp) =>
      page.route(name, (route) =>
        route.request().url() !== selected && types.test(route.request().url())
          ? route.abort()
          : route.fallback()
      );

    await unavailable(/\.(?:webp|png)$/);
    await preview.click();
    await expect(image).toHaveJSProperty("currentSrc", selected);
    await expect
      .poll(() =>
        image.evaluate((img) =>
          img instanceof HTMLImageElement ? img.naturalWidth : 0
        )
      )
      .toBeGreaterThan(0);
    const fallback = await bounds(image);
    await page.keyboard.press("Escape");
    await page.unroute(name);

    // Without the WebP the viewer still shows the original.
    await unavailable(/\.webp$/);
    await preview.click();
    await expect(image).toHaveJSProperty("currentSrc", original);
    await expect(image).toHaveJSProperty("naturalWidth", 1920);
    expect(await bounds(image)).toEqual(fallback);
    await page.keyboard.press("Escape");
    await page.unroute(name);

    requests.clear();
    await preview.click();
    await expect(image).toHaveJSProperty("naturalWidth", 1920);
    const full = await image.evaluate((img) =>
      img instanceof HTMLImageElement ? img.currentSrc : ""
    );
    expect(full).toMatch(/\.webp$/);
    expect(requests.has(full)).toBe(true);
    expect(requests.has(original)).toBe(false);
    expect(await bounds(image)).toEqual(fallback);
    await page.keyboard.press("Escape");
  }
});

test("allows a failed reference scan to be retried without leaving the dialog", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/references");
  const dialog = page.getByRole("dialog");
  await page.route(
    /-reference[^/]*\.(?:webp|jpg)$/,
    async (route) => {
      await expect(dialog.getByRole("status")).toHaveText("Ładowanie skanu…");
      await route.abort();
    },
    // The WebP and then the original fail, on the first visit and one retry.
    { times: 4 }
  );
  const card = page.getByRole("button", { name: /Waran Regały/ });
  await card.click();
  await expect(dialog.getByRole("alert")).toBeVisible();
  await page.setViewportSize({ width: 568, height: 320 });
  const retry = dialog.getByRole("button", { name: "Spróbuj ponownie" });
  await expect(retry).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(retry).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    dialog.getByRole("img", { name: /Waran Regały/ })
  ).toBeInViewport();
  await expect(dialog.getByRole("link")).toBeFocused();
  await expect(dialog.getByRole("alert")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(card).toBeFocused();
});

test("resets a scrolled menu and closes it on browser history changes", async ({
  page,
}) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  const menu = page.getByRole("button", { name: "Menu główne" });
  const nav = page.getByRole("navigation");
  const last = nav.getByRole("link", { name: "Odkryj gminę" });
  await menu.click();
  await last.scrollIntoViewIfNeeded();
  expect(await nav.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
  await page.keyboard.press("Escape");
  await menu.click();
  await expect(nav).toHaveJSProperty("scrollTop", 0);
  await last.click();
  await expect(page.getByRole("combobox")).toBeVisible();
  await menu.click();
  await expect(nav).toHaveJSProperty("scrollTop", 0);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("main")).toBeFocused();
  await menu.click();
  await page.goForward();
  await expect(page.getByRole("combobox")).toBeVisible();
  await expect(nav).toBeHidden();
});

test("preserves quiz time and feedback while the mobile menu covers the question", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/quiz");
  const timer = page.getByRole("progressbar");
  await expect(timer).toBeVisible();
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 500))
  );
  await page.clock.runFor(3500);
  const remaining = Number(await timer.getAttribute("value"));
  expect(remaining).toBeGreaterThan(4500);
  expect(remaining).toBeLessThan(8000);
  const menu = page.getByRole("button", { name: "Menu główne" });
  await menu.press("Enter");
  await expect(page.locator("main")).toBeHidden();
  await page.clock.runFor(13500);
  await page.keyboard.press("Escape");
  await expect(timer).toHaveAttribute("value", String(remaining));
  await expect(page.getByRole("status")).toContainText("1 / 5");
  await page.clock.runFor(remaining - 1200);
  await expect(timer).not.toHaveAttribute("value", "0");
  await page.clock.runFor(1200);
  await expect(timer).toHaveAttribute("value", "0");
  await page.clock.runFor(3000);
  await expect(page.getByRole("status")).toContainText("2 / 5");
  const answer = page.getByRole("button", { name: "Joego Bidena" });
  await answer.press("Enter");
  await page.clock.runFor(1000);
  await expect(answer).toHaveAttribute("data-incorrect", "true");
  await menu.press("Enter");
  await page.clock.runFor(5000);
  await page.keyboard.press("Escape");
  await expect(answer).toHaveAttribute("data-incorrect", "true");
  await page.clock.runFor(3000);
  await expect(page.getByRole("status")).toContainText("3 / 5");
});

test("brings references in from above once the scan is ready", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.addStyleTag({
    content: "main li, dialog a img { animation-play-state: paused; }",
  });
  await page.getByRole("button", { name: "Menu główne" }).click();
  await page.getByRole("link", { name: "Referencje" }).click();
  const card = page.getByRole("button", { name: /Waran Regały/ });
  await expect(card).toBeVisible();
  const rows = page.getByRole("listitem");
  const delays = await rows.evaluateAll((items) =>
    items.map((item) => item.getAnimations()[0]?.effect?.getTiming().delay)
  );
  expect(delays[1]).toBeGreaterThan(delays[0] ?? 0);

  const dialog = page.getByRole("dialog");
  await page.route(/waran-reference.*\.webp$/, async (route) => {
    await expect(dialog.getByRole("status")).toBeVisible();
    await expect(dialog.getByRole("link")).toHaveCount(0);
    await route.continue();
  });
  await card.press("Enter");
  const scan = dialog.getByRole("img", { name: /Skan referencji/ });
  await expect(scan).toBeVisible();
  const frames = await scan.evaluate((image) => {
    const [animation] = image.getAnimations();
    if (!animation?.effect) throw new Error("Missing scan entrance");
    const duration = Number(animation.effect.getTiming().duration);
    const topAt = (fraction: number) => {
      animation.currentTime = fraction * duration;
      return image.getBoundingClientRect().top;
    };
    return { start: topAt(0), middle: topAt(0.5), end: topAt(1) };
  });
  expect(frames.middle).toBeGreaterThan(frames.start);
  expect(frames.end).toBeGreaterThan(frames.middle);
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await card.press("Enter");
  await expect(scan).toBeVisible();
  expect(
    await dialog.evaluate((el) => el.getAnimations({ subtree: true }).length)
  ).toBe(0);
  expect(await rows.first().evaluate((li) => li.getAnimations().length)).toBe(
    0
  );
});

test("separates the quiz timer from the question at double text size", async ({
  page,
}) => {
  await page.setViewportSize({ width: 480, height: 320 });
  await page.clock.install();
  await page.goto("/quiz");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  await expect(page.getByRole("progressbar")).toBeVisible();
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 500))
  );
  for (let question = 1; question <= 5; question++) {
    for (const width of [480, 568, 640, 844]) {
      await page.setViewportSize({ width, height: 320 });
      await expectNoOverflow(page);
      const status = await bounds(page.getByRole("status"));
      const time = await bounds(page.getByRole("progressbar"));
      expect(time.width).toBeGreaterThan(40);
      expect(
        time.x >= status.x + status.width || time.y >= status.y + status.height
      ).toBe(true);
      const title = await bounds(page.getByRole("heading", { level: 1 }));
      const first = await bounds(
        page.getByRole("main").getByRole("button").first()
      );
      expect(first.y).toBeGreaterThanOrEqual(title.y + title.height);
    }
    await page.clock.runFor(13000);
  }
  await page.setViewportSize({ width: 480, height: 320 });
  await expect(page.getByRole("definition")).toHaveCount(3);
  await expectNoOverflow(page);
});

test("counts only visible time across repeated menu interruptions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/quiz");
  const timer = page.getByRole("progressbar");
  await expect(timer).toBeVisible();
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 200))
  );
  const menu = page.getByRole("button", { name: "Menu główne" });
  async function interrupt() {
    await menu.press("Enter");
    await expect(page.locator("main")).toBeHidden();
    await page.clock.runFor(4500);
    await page.keyboard.press("Escape");
    await expect(timer).toBeVisible();
  }
  for (let i = 0; i < 5; i++) {
    await page.clock.runFor(900);
    await interrupt();
  }
  await expect(timer).toHaveAttribute("aria-valuetext", "6 s");
  const wrong = page.getByRole("button", { name: "Stadion sportowy" });
  await wrong.press("Enter");
  await page.clock.runFor(700);
  await interrupt();
  await page.clock.runFor(300);
  await expect(wrong).toHaveAttribute("data-incorrect", "true");
  const status = page.getByRole("status");
  await expect(status).toContainText("Centrum Wystawienniczo-Kongresowe");
  await page.clock.runFor(1750);
  await interrupt();
  await page.clock.runFor(249);
  await expect(wrong).toBeVisible();
  await page.clock.runFor(1);
  await expect(status).toHaveText("Pytanie 2 / 5");
  await expect(timer).toHaveAttribute("value", "10000");
});
