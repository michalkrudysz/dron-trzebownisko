import { expect, test } from "@playwright/test";
import { typeset } from "../src/utils/typography.ts";
import { expectJoinedWords } from "./textFlow.ts";

test("binds short words, initials and units without joining unrelated words", () => {
  for (const word of "aAiIoOuUwWzZ") {
    expect(typeset(`${word} domu`)).toBe(`${word}\u00a0domu`);
  }

  const examples = [
    ["by z innej perspektywy", "by z\u00a0innej perspektywy"],
    ["i z\n   którymi", "i\u00a0z\u00a0którymi"],
    ["„W mieście” (o św. Janie)", "„W\u00a0mieście” (o\u00a0św.\u00a0Janie)"],
    ["I took a photo", "I\u00a0took a\u00a0photo"],
    ["A village’s history", "A\u00a0village’s history"],
    ["'I saw a church'", "'I\u00a0saw a\u00a0church'"],
    ["St Jadwiga and St. Jerome", "St\u00a0Jadwiga and St.\u00a0Jerome"],
    ["Sp. z o.o.", "Sp. z\u00a0o.o."],
    ["art. 10", "art.\u00a010"],
    ["W XVII wieku", "W\u00a0XVII\u00a0wieku"],
    ["II wojną światową", "II\u00a0wojną światową"],
    ["Jan Paweł II", "Jan Paweł\u00a0II"],
    ["Pope John Paul II.", "Pope John Paul\u00a0II."],
    ["Dimitrios II w falach", "Dimitrios\u00a0II w\u00a0falach"],
    ["XVIII-wieczna brama", "XVIII-wieczna brama"],
    ["30 × 20 m court", "30\u00a0×\u00a020\u00a0m court"],
    ["14 lutego i 2 June", "14\u00a0lutego i\u00a02\u00a0June"],
    ["61,5 metra", "61,5\u00a0metra"],
    ["1,2 hektara", "1,2\u00a0hektara"],
    ["163 tonnes", "163\u00a0tonnes"],
    ["20 m above", "20\u00a0m above"],
    ["J. Motyka · PDF 17", "J.\u00a0Motyka · PDF\u00a017"],
    ["2019 roku i 10 sekund", "2019\u00a0roku i\u00a010\u00a0sekund"],
  ] satisfies [string, string][];
  for (const [raw, expected] of examples) {
    expect(typeset(raw)).toBe(expected);
    expect(typeset(expected)).toBe(expected);
  }
});

test("keeps the full village name visible at double text size", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/discover");
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  const search = page.getByRole("combobox");
  await search.fill("Trzebownisko");
  await page.getByRole("option", { name: "Trzebownisko" }).click();
  const value = page.locator(".village__single-value");
  await expect(value).toHaveText("Trzebownisko");
  expect(await value.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true
  );
  await expectJoinedWords(value);
});

test("keeps long source names intact in narrow landscape captions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 544, height: 320 });
  await page.goto("/portfolio");
  const photo = page.locator('main ul img[src*="san-into-the-wisla-2019"]');
  await expect(photo).toBeAttached();
  await page.addStyleTag({ content: "html { font-size: 200% }" });
  for (const language of ["pl", "en"]) {
    if (language === "en")
      await page.getByRole("button", { name: "English" }).click();
    await expect(page.locator("html")).toHaveAttribute("lang", language);
    await photo.click();
    const caption = page.getByRole("dialog").locator("figcaption");
    await expect(caption).toContainText("Zagospodarowania");
    await expectJoinedWords(caption);
    await page.keyboard.press("Escape");
  }
});

test("keeps the countdown and unit together with extra text spacing", async ({
  page,
}) => {
  await page.setViewportSize({ width: 568, height: 320 });
  await page.clock.setFixedTime(new Date());
  await page.goto("/quiz");
  await expect(page.getByRole("progressbar")).toBeVisible();
  await page.addStyleTag({
    content:
      "body * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important }",
  });
  const countdown = page.getByText(/^10\s+s$/);
  await expect(countdown).toBeVisible();
  const lines = await countdown.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return new Set(Array.from(range.getClientRects(), (rect) => rect.top)).size;
  });
  expect(lines).toBe(1);
});

for (const language of ["PL", "EN"]) {
  test(
    "keeps short words on the same line as their neighbours in " + language,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript(
        (lang) => localStorage.setItem("language", lang),
        language
      );
      for (const path of [
        "/",
        "/portfolio",
        "/references",
        "/discover",
        "/quiz",
      ]) {
        await page.goto(path);
        await expect(page.getByRole("main")).toBeVisible();
        for (const [width, height, size] of [
          [1518, 700, 100],
          [1148, 992, 100],
          [844, 390, 100],
          [390, 844, 100],
          [320, 568, 150],
          [320, 568, 200],
          [568, 320, 200],
          [576, 320, 200],
        ] satisfies [number, number, number][]) {
          await page.setViewportSize({ width, height });
          await page.evaluate(async (percent) => {
            document.documentElement.style.fontSize = `${percent}%`;
            await document.fonts.ready;
          }, size);
          await expectJoinedWords(page.locator("#root"));
          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - innerWidth
          );
          expect(overflow).toBeLessThanOrEqual(1);
          if (size > 100) {
            const toggle = page.locator("button[aria-controls=navigation]");
            await toggle.click();
            const nav = page.getByRole("navigation");
            await expectJoinedWords(nav);
            expect(
              await nav.evaluate((el) => el.scrollWidth <= el.clientWidth)
            ).toBe(true);
            const last = nav.getByRole("link").last();
            await last.scrollIntoViewIfNeeded();
            await expect(last).toBeInViewport({ ratio: 1 });
            await page.keyboard.press("Escape");
            await expect(toggle).toBeFocused();
          }
        }
      }
    }
  );
}
