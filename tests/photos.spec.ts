import { expect, test } from "@playwright/test";

const galleries = [
  { path: "/discover", count: 44 },
  { path: "/portfolio", count: 50 },
];

for (const { path, count } of galleries) {
  test(`opens all ${count} photos on ${path} with bilingual captions and sources`, async ({
    page,
  }) => {
    await page.goto(path);
    const previews = page.locator(
      "main ul > li > button[aria-haspopup=dialog]"
    );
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
        await expect(modal.locator("figure img")).toHaveAttribute("src", src);
        const date = await modal.locator("figcaption p").first().innerText();
        const fact = await modal.locator("figcaption p").last().innerText();
        expect(date).toContain(
          language === "pl"
            ? "Rok z archiwalnego podpisu"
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
  await page.locator('img[src*="wislok-into-the-san-2019-2-"]').click();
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
});
