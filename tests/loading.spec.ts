import { expect, test, type Page } from "@playwright/test";
import { holdRequests } from "./holdRequests.ts";

function watchOriginals(page: Page) {
  const originals: string[] = [];
  page.on("request", (request) => {
    if (/\/assets\/.*\.(?:png|mp4|jpg)$/.test(request.url()))
      originals.push(request.url());
  });
  return originals;
}

async function expectLoading(page: Page) {
  await expect(page.locator("#loading")).toBeVisible();
  await expect(page.locator("#root")).toHaveJSProperty("inert", true);
  await expect(page.getByRole("main")).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(page.locator("#root :focus")).toHaveCount(0);
}

function footerGlow(page: Page) {
  return page
    .getByRole("contentinfo")
    .evaluate((footer) => getComputedStyle(footer, "::before").opacity);
}

async function expectReady(page: Page) {
  await expect(page.locator("#loading")).toBeHidden();
  await expect(page.getByRole("main")).toBeVisible();
  const status = await page.locator("#root").evaluate((root) => ({
    fonts: document.fonts.status,
    // Lazy photos below the first screen and hidden preloads may still load.
    missing: Array.from(root.querySelectorAll("img"))
      .filter(
        (img) =>
          !img.closest("[hidden]") &&
          (img.loading !== "lazy" ||
            img.getBoundingClientRect().top < innerHeight)
      )
      .filter((img) => !img.complete || !img.naturalWidth)
      .map((img) => img.src),
  }));
  expect(status).toEqual({ fonts: "loaded", missing: [] });
}

test("shows the loader before startup and waits for fonts but not lazy photos", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const originals = watchOriginals(page);
  const script = await holdRequests(page, /\/index-[^/]+\.js$/);
  const font = await holdRequests(page, /Barlow-Bold-.*\.woff2$/);
  const last = await holdRequests(page, /zakrzowek-2019-2-.*\.webp$/);
  await page.goto("/portfolio", { waitUntil: "commit" });
  await script.requested;
  await expectLoading(page);
  await expect(page.getByText("Ładowanie…")).toBeVisible();
  expect(await footerGlow(page)).toBe("0.225");
  script.release();
  await font.requested;
  await expectLoading(page);
  // The page appears while the last grid photo is still on its way.
  font.release();
  await expectReady(page);
  expect(
    await page.evaluate(() =>
      Array.from(document.fonts).some(
        (font) =>
          font.family.includes("Barlow") &&
          font.weight === "700" &&
          font.status === "loaded"
      )
    )
  ).toBe(true);
  await expect(page.locator("main ul li button img")).toHaveCount(50);
  const lastPhoto = page.locator("main ul li img").last();
  await expect(lastPhoto).toHaveAttribute("loading", "lazy");
  await lastPhoto.scrollIntoViewIfNeeded();
  await last.requested;
  last.release();
  await expect(lastPhoto).toHaveJSProperty("naturalWidth", 512);
  expect(originals).toEqual([]);
});

test("keeps the home page usable if the web fonts fail", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route(/\.woff2$/, (route) => route.abort());
  await page.goto("/");
  await expectReady(page);
  expect(
    await page.evaluate(() =>
      Array.from(document.fonts).some(
        (font) => font.family.includes("Barlow") && font.status === "error"
      )
    )
  ).toBe(true);
  await expect(page.getByRole("heading", { name: /Cześć!/ })).toBeVisible();
  const footer = page.getByRole("contentinfo");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer).toBeInViewport({ ratio: 1 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth)
  ).toBeLessThanOrEqual(390);
});

test("respects saved English before the application script arrives", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("language", "EN"));
  const script = await holdRequests(page, /\/index-[^/]+\.js$/);
  await page.goto("/", { waitUntil: "commit" });
  await script.requested;
  const loader = page.locator("#loading");
  await expect(loader.getByText("Loading…")).toBeVisible();
  await expect(loader.getByText("Ładowanie…")).toBeHidden();
  const credit = loader.locator("footer");
  await expect(credit).toHaveText(/2017–\d{4}/);
  expect(await footerGlow(page)).toBe("1");
  const label = await credit.innerText();
  await loader.locator("a").evaluate((link) => {
    for (const animation of link.getAnimations()) animation.finish();
  });
  await expect(loader.getByRole("link", { name: "Reload page" })).toBeVisible();
  script.release();
  await expectReady(page);
  await expect(page.getByRole("contentinfo")).toHaveText(label);
  await expect(page.getByRole("heading", { name: /Hello!/ })).toBeVisible();
});

test("waits for the original if a thumbnail fails", async ({ page }) => {
  const fallback = await holdRequests(page, /cyprus-2019-2-.*\.png$/);
  await page.route(/cyprus-2019-2-.*\.webp$/, (route) => route.abort());
  await page.goto("/portfolio", { waitUntil: "domcontentloaded" });
  await fallback.requested;
  await expectLoading(page);
  fallback.release();
  await expectReady(page);
});

test("keeps the quiz clock stopped during a delayed first image", async ({
  page,
}) => {
  await page.clock.install();
  await page.setViewportSize({ width: 390, height: 844 });
  const first = await holdRequests(page, /airport-2018-3-.*\.webp$/);
  const fifth: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes('airport-2018-4-')) fifth.push(request.url());
  });
  await page.goto("/quiz", { waitUntil: "domcontentloaded" });
  await first.requested;
  await expectLoading(page);
  await page.clock.fastForward(14000);
  await expectLoading(page);
  await expect(page.locator("progress")).toHaveAttribute("value", "10000");
  // The later photos wait until the first question is on screen.
  expect(fifth).toEqual([]);
  first.release();
  await expectReady(page);
  await expect(page.getByRole("status")).toHaveText("Pytanie 1 / 5");
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect.poll(() => fifth.length).toBeGreaterThan(0);
  await page.clock.runFor(1000);
  await expect(page.getByRole("progressbar")).toHaveAttribute("value", "9000");
});

test("replaces a pending route on Back and does not reveal stale content", async ({
  page,
}) => {
  await page.goto("/");
  const chunk = await holdRequests(page, /\/Portfolio-.*\.js$/);
  await page.getByRole("main").getByRole("link", { name: "Portfolio" }).click();
  await chunk.requested;
  await expectLoading(page);
  expect(await footerGlow(page)).toBe("0.5");
  await page.goBack();
  await expectReady(page);
  expect(await footerGlow(page)).toBe("1");
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.getByRole("heading", { name: /Cześć!/ })).toBeVisible();
  const image = await holdRequests(page, /cyprus-2019-2-.*\.webp$/);
  chunk.release();
  await page.goForward();
  await image.requested;
  await expectLoading(page);
  expect(await footerGlow(page)).toBe("0.5");
  await page.goBack();
  await expectReady(page);
  await expect(page.getByRole("main")).toBeFocused();
  image.release();
  await expect(page.getByRole("heading", { name: /Cześć!/ })).toBeVisible();
  await page.goForward();
  await expectReady(page);
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Portfolio");
});

test("recovers a missing route module without a reload loop", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "English" }).click();
  const chunk = /\/Portfolio-.*\.js$/;
  await page.route(chunk, (route) => route.abort());
  await page.getByRole("main").getByRole("link", { name: "Portfolio" }).click();
  await expect(page).toHaveTitle(
    "The page could not be loaded – Dron Trzebownisko"
  );
  await expect(
    page.getByRole("heading", { name: "The page could not be loaded" })
  ).toBeFocused();
  await page.unroute(chunk);
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Portfolio");
  await expectReady(page);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("shows a retry action when both image versions fail", async ({ page }) => {
  const image = /cyprus-2019-2-.*\.(?:webp|png)$/;
  await page.route(image, (route) => route.abort());
  await page.goto("/portfolio");
  await expect(
    page.getByRole("heading", { name: "Nie udało się wczytać strony" })
  ).toBeFocused();
  await page.unroute(image);
  await page.getByRole("button", { name: "Spróbuj ponownie" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Portfolio");
  await expectReady(page);
});

test("loads all eight logos before the first rotation", async ({ page }) => {
  const logo = await holdRequests(page, /tubis-film-.*\.webp$/);
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await logo.requested;
  await expectLoading(page);
  logo.release();
  await expectReady(page);
  const loaded = await page
    .locator("main img")
    .evaluateAll(
      (images) => new Set(images.map((image) => image.getAttribute("src"))).size
    );
  expect(loaded).toBe(8);
  await expect(page.getByRole("main").getByRole("button")).toHaveCount(4);
});

test("waits for the currently selected responsive image after rotation", async ({
  page,
}) => {
  const portrait = { width: 390, height: 844 },
    landscape = { width: 844, height: 390 };
  await page.setViewportSize(portrait);
  // A held film poster keeps the loader up while the window turns.
  const poster = await holdRequests(
    page,
    /marzena-i-szczepan-photo-.*\.webp$/
  );
  const originals = watchOriginals(page);
  await page.goto("/portfolio", { waitUntil: "domcontentloaded" });
  await poster.requested;
  const featured = page.locator("main img[sizes]").first();
  const thumbnail = await featured.evaluate((img) => {
    if (!(img instanceof HTMLImageElement)) throw new Error("Missing photo");
    const [first = ""] = img.srcset.split(" ");
    return new URL(first, location.href).href;
  });
  for (const viewport of [landscape, portrait, landscape]) {
    await page.setViewportSize(viewport);
    await page.evaluate(async () => {
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
    });
    await expectLoading(page);
    await expect(featured).toHaveJSProperty("currentSrc", thumbnail);
  }

  // Let the small preview finish so the next request is the larger one.
  await expect
    .poll(() =>
      featured.evaluate(
        (img) =>
          img instanceof HTMLImageElement && img.complete && img.naturalWidth > 0
      )
    )
    .toBe(true);
  // The lazy grid may fetch the same small preview, so hold only larger ones.
  const small = thumbnail.slice(thumbnail.lastIndexOf("/") + 1);
  const larger = await holdRequests(
    page,
    new RegExp(`/(?!${small.replace(".", "\\.")}$)cyprus-2019-2-[^/]*\\.webp$`)
  );
  await page.setViewportSize({ width: 1280, height: 720 });
  const selected = (await larger.requested).url();
  expect(selected).not.toBe(thumbnail);
  poster.release();
  await expectLoading(page);
  larger.release();
  await expectReady(page);
  await expect(featured).toHaveJSProperty("currentSrc", selected);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Portfolio");
  expect(originals).toEqual([]);
});

test("adapts the carousel image when text zoom changes the column width", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  const originals = watchOriginals(page);
  await page.goto("/portfolio");
  await expectReady(page);
  const featured = page.locator("main img[sizes]").first();
  const first = await featured.evaluate((img) => {
    if (!(img instanceof HTMLImageElement)) throw new Error("Missing photo");
    return img.currentSrc;
  });
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  await expect
    .poll(() =>
      featured.evaluate(
        (img, small) =>
          img instanceof HTMLImageElement &&
          img.clientWidth > 512 &&
          img.complete &&
          img.naturalWidth > 0 &&
          img.currentSrc !== small,
        first
      )
    )
    .toBe(true);
  expect(originals).toEqual([]);
});

test("reserves each film's frame while the poster is visible", async ({
  page,
}) => {
  await page.goto("/portfolio");
  for (const clip of [
    "Ida i Cezary",
    "Marzena i Szczepan",
    "Film korporacyjny",
  ]) {
    const preview = page.getByRole("button", { name: "Odtwórz " + clip });
    const poster = await preview
      .locator("img")
      .evaluate((image) =>
        image instanceof HTMLImageElement ? image.currentSrc : ""
      );
    const pattern = /\.mp4$/;
    const film = await holdRequests(page, pattern);
    await preview.click();
    await film.requested;
    const dialog = page.getByRole("dialog");
    const video = dialog.locator("video");
    await expect(dialog.getByRole("status")).toHaveText("Ładowanie filmu…");
    await expect(video).toHaveJSProperty("poster", poster);
    const slider = dialog.getByRole("slider");
    const position = await slider.boundingBox();
    film.release();
    await expect(video).toHaveJSProperty("paused", false);
    await expect(dialog.getByRole("status")).toHaveCount(0);
    expect(await slider.boundingBox()).toEqual(position);
    await page.keyboard.press("Escape");
    await expect(preview).toBeFocused();
    await page.unroute(pattern);
  }
});

test("retries a failed video in the same dialog and restores playback controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/portfolio");
  await page.getByRole("button", { name: "English" }).click();
  const pattern = /\.mp4$/;
  await page.route(pattern, (route) => route.abort());
  const preview = page.getByRole("button", { name: "Play Corporate film" });
  await preview.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("alert")).toHaveText(
    "The video could not be loaded."
  );
  const retry = dialog.getByRole("button", { name: "Try again" });
  await expect(retry).toBeFocused();
  await page.unroute(pattern);
  await page.keyboard.press("Enter");
  await expect(dialog.locator("video")).toHaveJSProperty("paused", false);
  await expect(dialog.getByRole("button", { name: "Pause" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(preview).toBeFocused();
});

test("releases a pending film when its viewer closes", async ({ page }) => {
  await page.goto("/portfolio");
  const film = await holdRequests(page, /\.mp4$/);
  await page.getByRole("button", { name: "Odtwórz Ida i Cezary" }).click();
  await film.requested;
  const player = await page
    .locator("dialog video")
    .evaluateHandle((element) => {
      if (!(element instanceof HTMLVideoElement))
        throw new Error("Missing video");
      return element;
    });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect
    .poll(() =>
      player.evaluate(
        (element) =>
          !element.hasAttribute("src") &&
          element.networkState === element.NETWORK_EMPTY
      )
    )
    .toBe(true);
  film.release();
  await player.dispose();
});

test("waits to offer a reload even when motion is reduced", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const photo = await holdRequests(page, /cyprus-2019-2-.*\.webp$/);
  await page.goto("/portfolio", { waitUntil: "domcontentloaded" });
  await photo.requested;
  const reload = page.locator("#loading a");
  await expect(reload).toBeHidden();
  const delay = await reload.evaluate((link) => {
    const [timer] = link.getAnimations();
    if (!timer?.effect) throw new Error("Missing reload delay");
    timer.finish();
    return timer.effect.getTiming().delay;
  });
  expect(delay).toBe(8000);
  await expect(reload).toBeVisible();
  expect(
    await page
      .locator(".drone")
      .evaluate((el) => el.getAnimations({ subtree: true }).length)
  ).toBe(0);
  photo.release();
  await expectReady(page);
});
