import { expect, test } from "@playwright/test";

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors()).toEqual([]);
});

test("persists the selected language and opens reference documents", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Cześć!/ })).toBeVisible();
  const logos = page.locator("section img");
  await expect(logos).toHaveCount(3);
  const names = await logos.evaluateAll((images) =>
    images.map((image) => image.getAttribute("alt"))
  );
  expect(new Set(names).size).toBe(3);

  await page.getByText("EN", { exact: true }).click();
  await expect(page.getByRole("heading", { name: /Hello!/ })).toBeVisible();
  await page.reload();
  await page.getByRole("link", { name: "References" }).click();
  await expect(page.locator("ul > li")).toHaveCount(8);
  await page.getByText("Waran Regały", { exact: true }).click();
  const modal = page.locator("#modal-reference");
  await expect(modal.getByAltText("reference")).toHaveAttribute(
    "src",
    /waran-reference/
  );
  await modal.getByAltText("close").click();
  await expect(modal).toBeEmpty();
});

test("navigates through the mobile menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByAltText("Open menu").click();
  await expect(page.getByAltText("Close menu")).toBeVisible();
  await page.getByRole("link", { name: "Referencje" }).click();
  await expect(
    page.getByRole("heading", { name: "Co piszą o mnie" })
  ).toBeVisible();
  await expect(page.getByAltText("Open menu")).toBeVisible();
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
  const modal = page.locator("#photo");
  await expect(modal.getByAltText("Port Lotniczy")).toBeVisible();
  await expect(modal.getByRole("link")).toHaveAttribute(
    "href",
    /^https:\/\/dzieje\.pl\//
  );
  await modal.getByAltText("close").click();
  await page.getByRole("link", { name: "Odkryj gminę" }).click();
  await expect(locations).toHaveCount(9);
});

test("wraps around the portfolio carousel and opens the selected photo", async ({
  page,
}) => {
  await page.goto("/portfolio");
  const first = page.getByAltText("Wybrzeże zatoki Coral Bay, Cypr").first();
  await expect(first).toBeVisible();
  await page.getByAltText("Button on the left").click();
  await expect(
    page.locator('img[src*="zakrzowek-2019-2"]').first()
  ).toBeVisible();
  await page.getByAltText("Button on the right").click();
  await first.click();
  const modal = page.locator("#photo");
  await expect(modal).toContainText("Wybrzeże zatoki Coral Bay, Cypr");
  await expect(modal).toContainText("2019");
  await modal.getByAltText("close").click();
  await expect(modal).toBeEmpty();
});

test("plays, pauses, seeks and resumes a production", async ({ page }) => {
  await page.goto("/portfolio");
  const preview = page.getByRole("button", {
    name: "Odtwórz Film korporacyjny",
  });
  await preview.click();
  const modal = page.locator("#video-modal");
  const video = modal.locator("video");
  const currentTime = () =>
    video.evaluate((element) => {
      if (!(element instanceof HTMLVideoElement)) {
        throw new Error("Expected a video element");
      }
      return element.currentTime;
    });

  await expect(video).toHaveJSProperty("paused", false);
  await expect.poll(currentTime).toBeGreaterThan(0);
  await page.keyboard.press("Space");
  await expect(video).toHaveJSProperty("paused", true);
  const start = await currentTime();
  await modal.getByAltText("forward").click();
  await expect.poll(currentTime).toBeCloseTo(start + 10);
  await modal.getByAltText("backward").click();
  expect(await currentTime()).toBeCloseTo(start);
  await modal.getByAltText("play").click();
  await expect(video).toHaveJSProperty("paused", false);
  await video.evaluate((element) => {
    if (element instanceof HTMLVideoElement) {
      element.currentTime = element.duration - 0.25;
    }
  });
  await expect(video).toHaveJSProperty("ended", true);
  await expect(modal.getByAltText("play")).toBeVisible();
  await page.keyboard.press("Space");
  await expect(video).toHaveJSProperty("paused", false);
  await expect.poll(currentTime).toBeLessThan(5);
  await modal.getByAltText("close").click();
  await expect(modal).toBeEmpty();
  await expect(preview).toBeFocused();
  await page.keyboard.press("Space");
  await expect(video).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(modal).toBeEmpty();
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
  await page.getByRole("button", { name: "Stadion sportowy" }).click();
  await page.clock.runFor(1000);
  await expect(first).toHaveClass(/_correctly_/);
  await page.clock.runFor(2000);

  const wrong = page.getByRole("button", { name: "Prezydent USA, Joe Biden" });
  await wrong.click();
  await page.clock.runFor(1000);
  await expect(wrong).toHaveClass(/_incorrectly_/);
  await page.clock.runFor(2000);

  for (let i = 0; i < 3; i++) {
    await expect(timer).toHaveAttribute("value", "10000");
    await page.clock.runFor(10000);
    await expect(timer).toHaveAttribute("value", "0");
    await page.clock.runFor(3000);
  }

  await expect(page.locator("p span")).toHaveText([
    "1 (20.00%)",
    "3 (60.00%)",
    "1 (20.00%)",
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
