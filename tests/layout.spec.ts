import { expect, test, type Locator, type Page } from "@playwright/test";

async function bounds(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error(`Missing layout box for ${locator.toString()}`);
  return box;
}

async function expectNoOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);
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
  await page.setViewportSize({ width: 1148, height: 992 });
  await expect(toggle).toBeHidden();
  await expect(
    page.locator("button[aria-controls=navigation]")
  ).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toHaveCount(1);
  await expect(page.getByRole("heading", { name: /Hello!/ })).toBeVisible();

  await page.setViewportSize({ width: 844, height: 390 });
  await expect(nav).toBeHidden();
  await toggle.click();
  const discover = nav.getByRole("link", { name: "Explore the Municipality" });
  await expect(discover).toBeInViewport({ ratio: 1 });
  await discover.click();
  await expect(page).toHaveURL(/\/discover$/);
  await expect(page.getByRole("combobox")).toBeVisible();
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
    [1280, 720],
    [844, 390],
    [431, 932],
    [320, 568],
  ] satisfies [number, number][]) {
    await page.setViewportSize({ width, height });
    await expectNoOverflow(page);
    const footer = await bounds(page.locator("#root footer"));
    expect(Math.abs(footer.x + footer.width / 2 - width / 2)).toBeLessThan(1);
    expect(footer.y + footer.height).toBeGreaterThanOrEqual(height - 1);
    if (width === 1148)
      expect(footer.y + footer.height).toBeLessThanOrEqual(height + 1);
    const cards = page.locator("section img");
    await expect(cards).toHaveCount(3);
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
    await expect(dialog.getByAltText("reference")).toBeInViewport({ ratio: 1 });
    await close.click({ trial: true });
  }
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(reference).toBeFocused();
  await reference.click();
  const fullScan = dialog.getByRole("link", { name: /Otwórz pełny skan/ });
  await expect(fullScan).toHaveAttribute("href", /waran-reference/);
  await expect(fullScan.getByText(/Otwórz pełny skan/)).toBeInViewport({
    ratio: 1,
  });
  await dialog.click({ position: { x: 4, y: 150 } });
  await expect(dialog).toHaveCount(0);
});

test("loads reference scans on demand and respects reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const scans: string[] = [];
  page.on("request", (request) => {
    if (
      request.url().includes("-reference") &&
      request.url().endsWith(".jpg")
    ) {
      scans.push(request.url());
    }
  });
  await page.goto("/");
  const resume = page.getByRole("button", { name: "Wznów zmianę referencji" });
  await expect(resume).toBeVisible();
  expect(scans).toHaveLength(0);
  await resume.click();
  await expect(
    page.getByRole("button", { name: "Pauza w przewijaniu referencji" })
  ).toBeVisible();
  await page.locator("section img").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect.poll(() => scans.length).toBe(1);
  await page.keyboard.press("Escape");
  await expect(resume).toBeVisible();
});
