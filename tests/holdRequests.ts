import type { Page } from "@playwright/test";

export async function holdRequests(page: Page, pattern: RegExp) {
  const { promise, resolve } = Promise.withResolvers<undefined>();
  const requested = page.waitForRequest(pattern);
  await page.route(pattern, async (route) => {
    await promise;
    await route.continue();
  });
  return { requested, release: () => resolve(undefined) };
}
