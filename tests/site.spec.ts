import { expect, test } from "@playwright/test";
import { expectJoinedWords } from "./textFlow.ts";

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

test("persists the selected language and opens reference documents", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Cześć!/ })).toBeVisible();
  const cards = page.getByRole("main").getByRole("button");
  await expect(cards.locator("img")).toHaveCount(4);
  const names = await cards.locator("strong").allTextContents();
  expect(new Set(names).size).toBe(4);

  await page.getByRole("button", { name: "EN – English" }).click();
  await expect(
    page.getByRole("button", { name: "PL – Polski" })
  ).toHaveAttribute("lang", "pl");
  await expect(page.getByRole("heading", { name: /Hello!/ })).toBeVisible();
  await page.reload();
  await page.getByRole("link", { name: "References" }).click();
  await expect(page.locator("ul > li")).toHaveCount(8);
  await page.getByText("Waran Regały", { exact: true }).click();
  const modal = page.getByRole("dialog");
  await expect(
    modal.getByRole("img", { name: "Reference letter · Waran Regały" })
  ).toHaveAttribute("src", /waran-reference/);
  await modal.getByRole("button", { name: "Close" }).click();
  await expect(modal).toHaveCount(0);
});

test("keeps the document title and description in sync with navigation and language", async ({
  page,
}) => {
  const description = page.locator('meta[name="description"]');
  await page.goto("/");
  await expect(page).toHaveTitle("Strona główna – Dron Trzebownisko");
  await page.getByRole("link", { name: "Referencje" }).click();
  await expect(page).toHaveTitle("Referencje – Dron Trzebownisko");
  await expect(description).toHaveAttribute("content", /opinie/);
  await page.getByRole("button", { name: "English" }).click();
  await expect(page).toHaveTitle("References – Dron Trzebownisko");
  await expect(description).toHaveAttribute("content", /letters of reference/);
  await page.getByRole("link", { name: "Explore the Municipality" }).click();
  await expect(page).toHaveTitle(
    "Explore the Municipality – Dron Trzebownisko"
  );
  await page.getByRole("link", { name: "Start", exact: true }).click();
  await expect(page).toHaveTitle("Jasionka quiz – Dron Trzebownisko");
  await expect(description).toHaveAttribute("content", /five questions/);
  await page.goto("/portfolio/");
  await expect(page).toHaveTitle("Portfolio – Dron Trzebownisko");
  await expect(description).toHaveAttribute("content", /edited/);
});

test("navigates through the mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Menu główne" });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await toggle.click();
  await page.getByRole("link", { name: "Referencje" }).click();
  await expect(
    page.getByRole("heading", { name: "Co piszą o mnie" })
  ).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("filters locations, opens a photo and resets the filter on navigation", async ({
  page,
}) => {
  await page.goto("/discover");
  const locations = page.locator("ol > li");
  await expect(locations).toHaveCount(9);
  await page.getByRole("combobox").fill("Jasionka");
  await page.getByRole("option", { name: "Jasionka" }).click();
  await expect(locations).toHaveCount(1);
  await expect(locations.locator("ul > li")).toHaveCount(6);
  await locations.locator("ul > li").first().click();
  const modal = page.getByRole("dialog");
  await expect(
    modal.getByAltText(/Terminal pasażerski lotniska Rzeszów-Jasionka/)
  ).toBeVisible();
  await expect(modal.getByRole("link")).toHaveAttribute(
    "href",
    /^https:\/\/gospodarkapodkarpacka\.pl\/news\/view\/1765\//
  );
  await modal.getByRole("button", { name: "Zamknij" }).click();
  await page.getByRole("link", { name: "Odkryj gminę" }).click();
  await expect(locations).toHaveCount(9);
});

test("announces village search and keyboard guidance in the selected language", async ({
  page,
}) => {
  await page.goto("/discover");
  const input = page.getByRole("combobox");
  const log = page.getByRole("log");
  await input.fill("Jas");
  await expect(log).toContainText("Liczba wyników to 1.");
  await expect(log).toContainText("Enter zatwierdza wybór");
  const option = page.getByRole("option", { name: "Jasionka" });
  await expect(option).toHaveCSS("outline-style", "solid");
  await input.press("Enter");
  await expect(page.getByRole("heading", { name: "Jasionka" })).toBeVisible();
  await page.getByRole("button", { name: "English" }).click();
  await input.fill("Wol");
  await expect(log).toContainText("1 result available");
  await expect(log).not.toContainText("wyników");
});

test("browses the village search with the keyboard", async ({ page }) => {
  await page.goto("/discover");
  const input = page.getByRole("combobox");
  const list = page.getByRole("listbox");
  const active = async () => {
    const id = await input.getAttribute("aria-activedescendant");
    return id ? page.locator(`[id="${id}"]`).innerText() : null;
  };
  await input.focus();
  await expect(list).toBeHidden();
  await input.press("ArrowDown");
  await expect(list).toBeVisible();
  await expect(input).toHaveAttribute("aria-expanded", "true");
  expect(await active()).toBe("Trzebownisko");
  await input.press("ArrowUp");
  expect(await active()).toBe("Stobierna");
  await input.press("Home");
  expect(await active()).toBe("Trzebownisko");
  await input.press("Escape");
  await expect(list).toBeHidden();
  // Searching ignores case and Polish letters.
  await input.fill("lukaw");
  await expect(page.getByRole("option")).toHaveText(["Łukawiec"]);
  await input.press("Tab");
  await expect(page.getByRole("heading", { name: "Łukawiec" })).toBeVisible();
  await expect(page.locator("ol > li")).toHaveCount(1);
  await input.focus();
  await input.press("ArrowDown");
  await expect(page.getByRole("option", { name: "Łukawiec" })).toHaveAttribute(
    "aria-selected",
    "true"
  );
  await input.fill("zzz");
  await expect(list).toHaveText("Brak opcji");
});

test("wraps around the portfolio carousel and opens the selected photo", async ({
  page,
}) => {
  await page.goto("/portfolio");
  const firstTitle = "Skalista wyspa Yeronisos u zachodnich wybrzeży Cypru";
  const hero = page.locator("main section").first();
  const first = hero.getByAltText(firstTitle);
  const position = hero.locator('[aria-live="polite"]');
  await expect(position).toHaveText("1 / 50");
  await expect(first).toBeVisible();
  await page.getByRole("button", { name: "Poprzednie zdjęcie" }).click();
  await expect(hero.locator('img[src*="zakrzowek-2019-2"]')).toBeVisible();
  await expect(position).toHaveText("50 / 50");
  await page.getByRole("button", { name: "Następne zdjęcie" }).click();
  await expect(position).toHaveText("1 / 50");
  await first.click();
  const modal = page.getByRole("dialog");
  await expect(modal).toContainText(firstTitle);
  await expect(modal).toContainText("2019");
  await modal.getByRole("button", { name: "Zamknij" }).click();
  await expect(modal).toHaveCount(0);
});

test("plays, pauses, seeks and resumes a production", async ({ page }) => {
  await page.goto("/portfolio");
  const preview = page.getByRole("button", {
    name: "Odtwórz Film korporacyjny",
  });
  await preview.click();
  const modal = page.getByRole("dialog");
  const video = modal.locator("video");
  const currentTime = () =>
    video.evaluate((element) => {
      if (!(element instanceof HTMLVideoElement)) {
        throw new Error("Expected a video element");
      }
      return element.currentTime;
    });

  await expect(video).toHaveJSProperty("paused", false);
  await expect.poll(currentTime).toBeGreaterThan(0.35);
  await page.keyboard.press("Space");
  await expect(video).toHaveJSProperty("paused", true);
  const start = await currentTime();
  await modal.getByRole("button", { name: "Przewiń o 10 sekund" }).click();
  await expect(video).toHaveJSProperty("seeking", false);
  await expect.poll(currentTime).toBeCloseTo(start + 10);
  await modal.getByRole("button", { name: "Cofnij o 10 sekund" }).click();
  await expect(video).toHaveJSProperty("seeking", false);
  await expect.poll(currentTime).toBeCloseTo(start);
  await modal.getByRole("button", { name: "Odtwórz" }).click();
  await expect(video).toHaveJSProperty("paused", false);
  await video.evaluate((element) => {
    if (element instanceof HTMLVideoElement) {
      element.currentTime = element.duration - 0.25;
    }
  });
  await expect(video).toHaveJSProperty("ended", true);
  await expect(modal.getByRole("button", { name: "Odtwórz" })).toBeVisible();
  await page.keyboard.press("Space");
  await expect(video).toHaveJSProperty("paused", false);
  await expect.poll(currentTime).toBeLessThan(5);
  await modal.getByRole("button", { name: "Zamknij" }).click();
  await expect(modal).toHaveCount(0);
  await expect(preview).toBeFocused();
  await page.keyboard.press("Space");
  await expect(video).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(modal).toHaveCount(0);
});

test("shows a film full screen and leaves full screen before closing it", async ({
  page,
}) => {
  // Without motion the controls change at once instead of fading.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/portfolio");
  test.skip(
    !(await page.evaluate(() => document.fullscreenEnabled)),
    "This engine has no full screen."
  );
  await page.getByRole("button", { name: "Odtwórz Film korporacyjny" }).click();
  const dialog = page.getByRole("dialog");
  const video = dialog.locator("video");
  const slider = dialog.getByRole("slider");
  const controls = slider.locator("xpath=../..");
  const enter = dialog.getByRole("button", { name: "Pełny ekran" });
  const leave = dialog.getByRole("button", { name: "Wyjdź z pełnego ekranu" });
  const fullScreen = () =>
    page.evaluate(
      () =>
        document.fullscreenElement?.contains(document.querySelector("video")) ??
        false
    );
  await expect(video).toHaveJSProperty("paused", false);
  await expect(dialog.getByRole("status")).toHaveCount(0);

  // The film covers the screen and keeps its own controls within reach.
  await enter.click();
  await expect.poll(fullScreen).toBe(true);
  await expect(leave).toBeFocused();
  const screen = await page.evaluate(() => ({
    x: 0,
    y: 0,
    width: innerWidth,
    height: innerHeight,
  }));
  expect(await video.boundingBox()).toEqual(screen);
  for (const control of [
    slider,
    dialog.getByRole("button", { name: "Pauza" }),
    leave,
  ]) {
    await expect(control).toBeInViewport({ ratio: 1 });
  }

  // Three quiet seconds send the controls away.
  await page.mouse.move(700, 300);
  await expect(controls).toHaveCSS("opacity", "1");
  await page.clock.runFor(3100);
  await expect(controls).toHaveCSS("opacity", "0");

  // A finger on the resting screen only brings them back. The film plays on.
  await video.evaluate((film) => {
    film.dispatchEvent(
      new PointerEvent("pointerdown", { bubbles: true, pointerType: "touch" })
    );
    if (film instanceof HTMLElement) film.click();
  });
  await expect(controls).toHaveCSS("opacity", "1");
  await expect(video).toHaveJSProperty("paused", false);

  // So does a move of the mouse.
  await page.clock.runFor(3100);
  await expect(controls).toHaveCSS("opacity", "0");
  await page.mouse.move(720, 320);
  await expect(controls).toHaveCSS("opacity", "1");

  // Escape leaves full screen and keeps the film open. F toggles it too.
  await page.keyboard.press("Escape");
  await expect.poll(fullScreen).toBe(false);
  await expect(enter).toBeVisible();
  await expect(video).toHaveJSProperty("paused", false);
  await page.keyboard.press("f");
  await expect.poll(fullScreen).toBe(true);
  await leave.click();
  await expect.poll(fullScreen).toBe(false);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("scores correct, incorrect and timed-out answers and restarts the quiz", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/quiz");
  const timer = page.getByRole("progressbar");
  await expect(timer).toHaveAttribute("max", "10000");
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 500))
  );

  const first = page.getByRole("button", {
    name: "Centrum Wystawienniczo-Kongresowe",
  });
  await first.click();
  await expect(
    page.getByRole("button", { name: "Stadion sportowy" })
  ).toBeDisabled();
  await page.clock.runFor(1000);
  await expect(first).toHaveAttribute("data-correct", "true");
  await page.clock.runFor(2000);

  const wrong = page.getByRole("button", { name: "Joego Bidena" });
  await wrong.click();
  await page.clock.runFor(1000);
  await expect(wrong).toHaveAttribute("data-incorrect", "true");
  await page.clock.runFor(2000);

  for (let i = 0; i < 3; i++) {
    await expect(timer).toHaveAttribute("value", "10000");
    await page.clock.runFor(10000);
    await expect(timer).toHaveAttribute("value", "0");
    await page.clock.runFor(1000);
    await expectJoinedWords(page.getByRole("main"));
    await page.clock.runFor(2000);
  }

  await expect(page.getByRole("definition")).toHaveText([
    "1 (20,00%)",
    "3 (60,00%)",
    "1 (20,00%)",
  ]);
  await page.getByRole("button", { name: "Powtórz test" }).click();
  await page.clock.resume();
  await expect(first).toBeVisible();
});

test("keeps the language during navigation when storage is blocked", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Storage blocked", "SecurityError");
      },
    });
  });
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/");
  await page.getByRole("button", { name: "English" }).click();
  const menu = page.getByRole("button", { name: "Main menu" });
  await menu.click();
  await page.getByRole("link", { name: "References" }).click();
  await expect(page).toHaveURL(/\/references$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("main")).toBeFocused();
});

test("keeps the quiz clock, order and score across both languages", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/quiz-reset");
  await expect(page).toHaveURL(/\/quiz$/);
  const timer = page.getByRole("progressbar");
  await expect(timer).toBeVisible();
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 500))
  );
  await page.clock.runFor(4000);
  const choices = page.getByRole("main").getByRole("button");
  const order = await choices.allTextContents();
  const index = order.indexOf("Centrum Wystawienniczo-Kongresowe");
  expect(index).toBeGreaterThanOrEqual(0);
  const english = page.getByRole("button", { name: "English" });
  const polish = page.getByRole("button", { name: "Polski" });
  await english.click();
  await expect(timer).toHaveAttribute("value", "6000");
  await expect(choices.nth(index)).toHaveText("Exhibition and Congress Centre");
  await page.clock.runFor(5000);
  await expect(timer).toHaveAttribute("value", "1000");
  await choices.nth(index).click();
  await polish.click();
  await page.clock.runFor(1000);
  await expect(page.getByRole("status")).toHaveText("Dobrze!");
  await page.clock.runFor(2000);

  for (const text of [
    "Papieża Jana Pawła II",
    "Kamień węgielny",
    "2012",
    "W Centrum Wystawienniczo-Kongresowym",
  ]) {
    await page.getByRole("button", { name: text, exact: true }).click();
    await page.clock.runFor(3000);
  }
  const score = page.getByRole("definition").first();
  await expect(score).toHaveText("5 (100,00%)");
  await english.click();
  await expect(score).toHaveText("5 (100.00%)");
  await page.getByText("Answers and sources").click();
  await expect(page.locator("details a")).toHaveCount(5);
  await expectJoinedWords(page.getByRole("main"));
  await expect(page.locator("details strong")).toHaveText([
    "Exhibition and Congress Centre",
    "Pope John Paul II",
    "The cornerstone",
    "2012",
    "At the Exhibition and Congress Centre",
  ]);
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(timer).toHaveAttribute("value", "10000");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
});

test("starts the quiz from a single link and supports keyboard play", async ({
  page,
  browserName,
}) => {
  await page.clock.install();
  await page.goto("/discover");
  const start = page.locator('main a[href^="/quiz"]');
  await expect(start).toHaveCount(1);
  await expect(start).toHaveAccessibleName("Rozpocznij");
  await expect(start).toHaveAttribute("href", "/quiz");
  await start.click();
  await expect(page.getByRole("status")).toHaveText("Pytanie 1 / 5");
  await expect(page.getByRole("progressbar")).toHaveAttribute("max", "10000");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  // On macOS WebKit, Option-Tab includes buttons in the focus order.
  await page.keyboard.press(
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab"
  );
  await expect(
    page.getByRole("main").getByRole("button").first()
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await page.clock.runFor(3000);
  await expect(page.getByRole("status")).toHaveText("Pytanie 2 / 5");

  await page.setViewportSize({ width: 480, height: 320 });
  await page.evaluate(() => document.fonts.ready);
  for (let question = 2; question < 5; question++) {
    await expectJoinedWords(page.getByRole("main"));
    await page.getByRole("main").getByRole("button").first().click();
    await page.clock.runFor(3000);
  }
  await expect(page.getByRole("status")).toHaveText("Pytanie 5 / 5");
  await expectJoinedWords(page.getByRole("main"));
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport({
    ratio: 1,
  });
});

test("gives every village its own bilingual introduction and source", async ({
  page,
}) => {
  await page.goto("/discover");
  const villages = page.locator("ol > li");
  await expect(villages).toHaveCount(9);
  const landmarks = {
    Jasionka: /7[,.]8\s+km/,
    Łąka: /Kostk/,
    Łukawiec: /Wisłok/,
    "Nowa Wieś": /61[,.]5/,
    Stobierna: /Nabielak/,
    Terliczka: /Pio/,
    Trzebownisko: /1934/,
    "Wólka Podleśna": /Wólka pod Lasem/,
    Zaczernie: /1910/,
  };
  for (const language of ["pl", "en"]) {
    if (language === "en")
      await page.getByRole("button", { name: "English" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    const descriptions = await villages.locator("p").allTextContents();
    expect(new Set(descriptions).size).toBe(9);
    for (const [name, detail] of Object.entries(landmarks)) {
      const row = villages.filter({
        has: page.getByRole("heading", { level: 2, name, exact: true }),
      });
      await expect(row.locator("p")).toContainText(detail);
      await expect(row.getByRole("link")).toHaveAttribute(
        "href",
        /^https:\/\//
      );
    }
  }
});
