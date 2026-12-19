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
