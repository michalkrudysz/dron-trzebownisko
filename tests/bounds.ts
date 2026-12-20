import { expect, type Locator } from "@playwright/test";

// The box of a visible element in viewport pixels. It is read directly,
// because subtracting fractional edges in Firefox can change after a scroll.
export async function bounds(locator: Locator) {
  await expect(locator).toBeVisible();
  return locator.evaluate((element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  });
}
