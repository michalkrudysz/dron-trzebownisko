import { expect, test, type Locator } from "@playwright/test";
import { expectJoinedWords } from "./textFlow.ts";
import { holdRequests } from "./holdRequests.ts";

const galleries = [
  { path: "/discover", count: 44 },
  { path: "/portfolio", count: 50 },
];

for (const { path, count } of galleries) {
  test(`opens all ${count} photos on ${path} with bilingual captions and sources`, async ({
    page,
  }) => {
    await page.goto(path);
    const previews = page
      .getByRole("main")
      .locator("ul > li > button[aria-haspopup=dialog]");
    await expect(previews).toHaveCount(count);
    const modal = page.getByRole("dialog");
    const captions = new Set<string>();
    const facts = new Set<string>();
    const originals = new Map<string, string>();

    for (const language of ["pl", "en"]) {
      if (language === "en")
        await page.getByRole("button", { name: "English" }).click();
      await expect(page.locator("html")).toHaveAttribute("lang", language);

      for (const preview of await previews.all()) {
        const image = preview.locator("img");
        const caption = await image.getAttribute("alt");
        const src = await image.getAttribute("src");
        if (!caption || !src) throw new Error("Missing photo or caption");
        await preview.press("Enter");
        await expect(modal).toHaveAccessibleName(caption);
        await expect(modal.getByRole("heading", { level: 2 })).toHaveText(
          caption
        );
        await expectJoinedWords(modal.locator("figcaption"));
        const fullPhoto = modal.locator("figure img");
        // The viewer shows the same photo as a full-size WebP.
        const stem = src
          .replace(/-.{8}\.png$/, "")
          .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        await expect(fullPhoto).toHaveAttribute(
          "src",
          new RegExp(`^${stem}-.{8}\\.webp$`)
        );
        const width = await fullPhoto.evaluate(async (element) => {
          if (!(element instanceof HTMLImageElement))
            throw new Error("Missing photo");
          await element.decode();
          return element.currentSrc === element.src ? element.naturalWidth : 0;
        });
        expect(width).toBe(1920);
        const date = await modal.locator("figcaption p").first().innerText();
        const fact = await modal.locator("figcaption p").last().innerText();
        expect(date).toContain(
          language === "pl"
            ? "Rok z\u00a0archiwalnego podpisu"
            : "Year in the original caption"
        );
        const year = /\b20\d{2}\b/.exec(date)?.[0];
        if (!year) throw new Error(`Missing year for ${caption}`);
        const links = modal.getByRole("link");
        const sources = await links.evaluateAll((items) =>
          items.map((item) => item.getAttribute("href"))
        );
        expect(sources.length).toBeGreaterThan(0);
        expect(new Set(sources).size).toBe(sources.length);
        expect(new Set(await links.allTextContents()).size).toBe(
          sources.length
        );
        for (const url of sources) expect(url).toMatch(/^https:\/\//);
        expect(fact.trim()).not.toBe("");
        expect(fact).not.toMatch(/Andrzej (był tutaj|was here)/);
        captions.add(caption);
        facts.add(fact);
        const record = JSON.stringify({ year, sources });
        if (language === "pl") originals.set(src, record);
        else expect(record).toBe(originals.get(src));
        await page.keyboard.press("Escape");
        await expect(modal).toHaveCount(0);
      }
    }

    expect(originals.size).toBe(count);
    expect(captions.size).toBe(2 * count);
    expect(facts.size).toBe(2 * count);
    expect(await page.pageErrors()).toEqual([]);
  });
}

test("keeps the river photo linked to Głogowiec and its original caption year", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/portfolio");
  const preview = page.getByRole("button", {
    name: /Ujście Wisłoka do Sanu w Głogowcu/,
  });
  await preview.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toHaveAccessibleName(
    /Ujście Wisłoka do Sanu w Głogowcu/
  );
  await expect(dialog).toContainText("2019");
  await expect(dialog).toContainText("Źródliska Jasiołki");
  const source = dialog.getByRole("link", { name: /Gmina Tryńcza/ });
  await source.scrollIntoViewIfNeeded();
  await expect(source).toBeInViewport({ ratio: 1 });
  await expect(source).toHaveAttribute("href", /^https:\/\/tryncza\.eu\//);
  await page.keyboard.press("Escape");
  await expect(preview).toBeFocused();
});

test("walks through visible villages, wraps and stays within the selected village", async ({
  page,
}) => {
  await page.goto("/discover");
  const photos = page
    .getByRole("main")
    .locator("ul > li > button[aria-haspopup=dialog]");
  const dialog = page.getByRole("dialog");
  const counter = dialog.locator('[aria-live="polite"]');
  const next = dialog.getByRole("button", { name: "Następne zdjęcie" });
  const previous = dialog.getByRole("button", { name: "Poprzednie zdjęcie" });
  await photos.nth(5).press("Enter");
  await expect(counter).toHaveText("6 / 44");
  await next.click();
  await expect(dialog).toHaveAccessibleName(/Kościół św. Onufrego w Łące/);
  await expect(counter).toHaveText("7 / 44");
  await expect(next).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(counter).toHaveText("6 / 44");
  await page.keyboard.press("Escape");
  await expect(photos.nth(5)).toBeFocused();

  await page.getByRole("combobox").fill("Jasionka");
  await page.getByRole("option", { name: "Jasionka" }).click();
  await photos.first().press("Enter");
  await previous.click();
  await expect(counter).toHaveText("6 / 6");
  await dialog.getByRole("link").last().press("ArrowRight");
  await expect(counter).toHaveText("1 / 6");
  await expect(dialog.locator("figure")).toBeFocused();
  await expect(dialog.getByRole("link")).toHaveAttribute(
    "href",
    /gospodarkapodkarpacka/
  );
  await page.keyboard.press("ArrowLeft");
  await expect(counter).toHaveText("6 / 6");
  await expect(dialog.locator("figure")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(photos.first()).toBeFocused();
  await expect(photos).toHaveCount(6);
});

test.describe("touch gallery", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("swipes through a gallery, scrolls the caption independently and keeps the selected slide", async ({
    page,
  }) => {
    await page.goto("/portfolio");
    await page.getByRole("button", { name: "English" }).tap();
    const hero = page.locator("main section").first();
    const open = hero.locator("button[aria-haspopup=dialog]");
    const dialog = page.getByRole("dialog");
    const count = dialog.locator('[aria-live="polite"]');
    const next = dialog.getByRole("button", { name: "Next photo" });
    const previous = dialog.getByRole("button", { name: "Previous photo" });

    async function swipe(target: Locator, dx: number, dy: number) {
      const touch = { identifier: 1, clientX: 190, clientY: 210 };
      await target.dispatchEvent("touchstart", { touches: [touch] });
      await target.dispatchEvent("touchend", {
        touches: [],
        changedTouches: [{ ...touch, clientX: 190 + dx, clientY: 210 + dy }],
      });
    }

    await swipe(open, -120, 10);
    await expect(hero.locator('[aria-live="polite"]')).toHaveText("2 / 50");
    await expect(dialog).toHaveCount(0);
    await open.tap();
    await expect(count).toHaveText("2 / 50");
    await swipe(next, -120, 0);
    await expect(hero.locator('[aria-live="polite"]')).toHaveText("2 / 50");
    await expect(count).toHaveText("2 / 50");
    const originalButton = await next.boundingBox();
    expect(originalButton).not.toBeNull();
    const figure = dialog.locator("figure");
    await swipe(figure, 120, -5);
    await expect(count).toHaveText("1 / 50");
    await previous.tap();
    await expect(count).toHaveText("50 / 50");
    expect(await next.boundingBox()).toEqual(originalButton);
    await swipe(figure, -110, 0);
    await expect(count).toHaveText("1 / 50");
    await swipe(figure, -45, 130);
    await swipe(figure, 10, 0);
    await expect(count).toHaveText("1 / 50");
    await page.setViewportSize({ width: 480, height: 320 });
    await dialog.getByRole("link").last().scrollIntoViewIfNeeded();
    expect(await figure.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    // A flick can deliver its last scroll delta one frame after the next tap.
    await figure.evaluate((slide) => {
      slide
        .closest("dialog")
        ?.addEventListener(
          "click",
          () => requestAnimationFrame(() => slide.scrollBy(0, 14)),
          { once: true }
        );
    });
    await next.tap();
    await expect(count).toHaveText("2 / 50");
    await page.evaluate(() => new Promise(requestAnimationFrame));
    expect(await figure.evaluate((el) => el.scrollTop)).toBe(0);
    await next.tap();
    await expect(count).toHaveText("3 / 50");
    await dialog.getByRole("button", { name: "Close" }).tap();
    await expect(hero.locator('[aria-live="polite"]')).toHaveText("3 / 50");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(open).toBeFocused();
    await open.press("ArrowLeft");
    await expect(hero.locator('[aria-live="polite"]')).toHaveText("2 / 50");
  });
});

test("shows the current slide while its preview is delayed and the original fails", async ({
  page,
}) => {
  await page.goto("/portfolio");
  const hero = page.locator("main section").first();
  const open = hero.locator("button[aria-haspopup=dialog]");
  await expect(open).toBeVisible();
  const delayed = await holdRequests(page, /cyprus-2019-3-.*\.webp$/);
  await open.press("ArrowRight");
  await delayed.requested;
  // Only the delayed previews load. The full WebP and the PNG both fail.
  const previews = (
    (await hero
      .locator('img[src*="cyprus-2019-3-"]')
      .getAttribute("srcset")) ?? ""
  )
    .split(",")
    .map((candidate) => {
      const [url = ""] = candidate.trim().split(" ");
      return new URL(url, page.url()).href;
    });
  await page.route(/cyprus-2019-3-.*\.(?:webp|png)$/, (route) =>
    previews.includes(route.request().url()) ? route.fallback() : route.abort()
  );
  await expect(open).toBeFocused();
  await open.press("Enter");
  const photo = page.getByRole("dialog").locator("figure img");
  await expect(photo).toHaveAttribute("src", /cyprus-2019-3-.*\.webp$/);
  delayed.release();
  await expect
    .poll(() =>
      photo.evaluate((img) =>
        img instanceof HTMLImageElement && img.complete ? img.naturalWidth : 0
      )
    )
    .toBeGreaterThan(0);
  expect([512, 1024]).toContain(
    await photo.evaluate((img) =>
      img instanceof HTMLImageElement ? img.naturalWidth : 0
    )
  );
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
});

test("uses originals when responsive previews are unavailable", async ({
  page,
}) => {
  await page.route(/(?:cyprus-2019-2|airport-2018)[^/]*\.webp$/, (route) =>
    route.abort()
  );
  for (const path of ["/portfolio", "/discover", "/quiz"]) {
    await page.goto(path);
    const photo = page.getByRole("main").getByRole("img").first();
    await expect(photo).not.toHaveAttribute("srcset");
    const fallback = await photo.evaluate(async (img) => {
      if (!(img instanceof HTMLImageElement)) throw new Error("Missing photo");
      await img.decode();
      return img.src === img.currentSrc && img.naturalWidth > 0;
    });
    expect(fallback).toBe(true);
  }
});

test("loads only the last original after a burst of navigation", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/portfolio");
  await page
    .getByRole("main")
    .locator("section")
    .first()
    .locator("button[aria-haspopup=dialog]")
    .press("Enter");
  const dialog = page.getByRole("dialog");
  const image = dialog.locator("figure img");
  await expect(image).toHaveJSProperty("naturalWidth", 1920);
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 200))
  );
  const requests: string[] = [];
  page.on("request", (request) => {
    if (/\.(?:webp|png)$/.test(request.url())) requests.push(request.url());
  });
  for (let n = 0; n < 8; n++) {
    await page.keyboard.press("ArrowRight");
    await page.clock.runFor(90);
  }
  await expect(dialog.locator("[aria-live]")).toHaveText("9 / 50");
  await expect(image).toHaveAttribute("src", /baltic-sea-2021-3-.*\.webp$/);
  const passed = [...requests];
  await page.clock.runFor(120);
  await expect(image).toHaveJSProperty("naturalWidth", 1920);
  const full = await image.evaluate((img) =>
    img instanceof HTMLImageElement ? img.currentSrc : ""
  );
  expect(full).toMatch(/baltic-sea-2021-3-.*\.webp$/);
  expect(requests.slice(passed.length)).toEqual([full]);
  // The slides passed on the way only fetched their small previews.
  const widths = await page.evaluate(
    (urls) =>
      Promise.all(
        urls.map(async (url) => {
          const image = new Image();
          image.src = url;
          await image.decode();
          return image.naturalWidth;
        })
      ),
    passed
  );
  expect(Math.max(0, ...widths)).toBeLessThan(1920);
});
