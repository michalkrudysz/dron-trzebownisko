import { expect, test, type Locator, type Page } from "@playwright/test";

async function bounds(locator: Locator) {
  await expect(locator).toBeVisible();
  // Read the size directly. Subtracting fractional edges in Firefox can change it after a scroll.
  return locator.evaluate((element) => {
    const { x, y, width, height } = element.getBoundingClientRect();
    return { x, y, width, height };
  });
}

async function expectNoOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth - clientWidth;
  });
  expect(overflow).toBeLessThanOrEqual(1);
}

function lock(row: Locator) {
  return row.evaluate((element) =>
    Number(getComputedStyle(element).getPropertyValue("--reference-lock"))
  );
}

// Every logo stays whole and in colour, in or out of the frame.
async function expectWholeLogos(rows: Locator) {
  const problems = await rows.locator("img").evaluateAll((images) =>
    images.flatMap((image) => {
      if (!(image instanceof HTMLImageElement)) return ["not an image"];
      const style = getComputedStyle(image);
      const box = image.getBoundingClientRect();
      const scale = Math.min(
        box.width / image.naturalWidth,
        box.height / image.naturalHeight
      );
      // A narrower image leaves side margins that its corners must stay within.
      const margin = (box.width - image.naturalWidth * scale) / 2;
      const corner = style.borderTopLeftRadius.endsWith("%")
        ? (parseFloat(style.borderTopLeftRadius) * box.width) / 100
        : parseFloat(style.borderTopLeftRadius);
      const whole =
        style.objectFit === "contain" &&
        Math.abs(box.width - box.height) < 0.5 &&
        (margin < 0.5 || corner <= margin + 0.5);
      return whole && style.filter === "none" && style.opacity === "1"
        ? []
        : [image.src];
    })
  );
  expect(problems).toEqual([]);
}

// Engines with anchor positioning share one frame on the list. The others
// draw the same corners on the chosen row.
async function expectFramed(row: Locator) {
  await expect
    .poll(() =>
      row.evaluate((button) => {
        const list = button.closest("ul");
        if (!list) throw new Error("Missing reference list");
        if (!CSS.supports("anchor-name: --reference"))
          return 1 - Number(getComputedStyle(button, "::after").opacity);
        const frame = getComputedStyle(list, "::after");
        const box = button.getBoundingClientRect();
        const top = box.top - list.getBoundingClientRect().top;
        return Math.max(
          1 - Number(frame.opacity),
          Math.abs(parseFloat(frame.top) - top),
          Math.abs(parseFloat(frame.height) - box.height)
        );
      })
    )
    .toBeLessThan(1.5);
}

test("sets the author's note beside the references and keeps it in view", async ({
  page,
}) => {
  // The rows arrive in sequence, so measure them once they are at rest.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/references");
  const title = page.getByRole("heading", { level: 1 });
  const note = page.getByText(/2023/);
  const hint = page.getByText("Wybierz referencję");
  const rows = page.getByRole("listitem").getByRole("button");
  await expect(rows).toHaveCount(8);
  await page.evaluate(() => document.fonts.ready);
  expect(
    await title.evaluate((heading) => getComputedStyle(heading).fontWeight)
  ).toBe("300");

  for (const [width, height] of [
    [1440, 900],
    [1148, 992],
    [1366, 625],
  ] satisfies [number, number][]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => scrollTo(0, 0));
    await expectNoOverflow(page);
    const logo = await bounds(page.getByRole("banner").getByRole("img"));
    const language = await bounds(
      page.getByRole("button", { name: "English" })
    );
    const heading = await bounds(title);
    const story = await bounds(note);
    expect(Math.abs(heading.x - logo.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(story.x - heading.x)).toBeLessThanOrEqual(1);
    expect(story.y).toBeGreaterThan(heading.y + heading.height);
    expect((await bounds(hint)).y).toBeGreaterThan(story.y + story.height);

    let lastBottom = 0;
    for (const row of await rows.all()) {
      const box = await bounds(row);
      expect(box.x).toBeGreaterThan(story.x + story.width);
      expect(
        Math.abs(box.x + box.width - language.x - language.width)
      ).toBeLessThanOrEqual(1);
      expect(box.y).toBeGreaterThanOrEqual(lastBottom - 1);
      lastBottom = box.y + box.height;
    }

    await rows.last().scrollIntoViewIfNeeded();
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(200);
    if (height >= 768) {
      await expect(title).toBeInViewport({ ratio: 1 });
      await expect(hint).toBeInViewport({ ratio: 1 });
    } else {
      // A short window cannot hold the whole introduction beside the list.
      await expect(title).not.toBeInViewport();
    }
  }
});

test("moves one frame to the reference under the pointer or keyboard focus", async ({
  page,
  browserName,
}) => {
  // On macOS WebKit, Option-Tab includes buttons in the focus order.
  const tab =
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab";
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/references");
  const rows = page.getByRole("listitem").getByRole("button");
  const first = rows.first();
  const third = rows.nth(2);
  await expect.poll(() => lock(first)).toBe(1);
  await expectFramed(first);
  await expect(first.getByText("Pokaż dokument")).toHaveCSS("opacity", "1");
  await expect(third.getByText("Pokaż dokument")).toHaveCSS("opacity", "0");

  await third.hover();
  await expect.poll(() => lock(third)).toBe(1);
  await expect.poll(() => lock(first)).toBe(0);
  await expectFramed(third);
  await expectWholeLogos(rows);
  await expect(third.getByText("Pokaż dokument")).toHaveCSS("opacity", "1");
  await page.mouse.move(2, 2);
  await expect.poll(() => lock(first)).toBe(1);
  await expectFramed(first);

  await third.focus();
  await page.keyboard.press(tab);
  const fourth = rows.nth(3);
  await expect(fourth).toBeFocused();
  await expect.poll(() => lock(fourth)).toBe(1);
  await expect.poll(() => lock(first)).toBe(0);
  await expectFramed(fourth);
  await expect(fourth).toHaveCSS("outline-style", "solid");

  // Whichever moved last chooses the row, even with the pointer at rest.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await rows.nth(6).hover();
  await expect.poll(() => lock(rows.nth(6))).toBe(1);
  await expect.poll(() => lock(fourth)).toBe(0);
  await page.keyboard.press(`Shift+${tab}`);
  await expect(third).toBeFocused();
  await expect.poll(() => lock(third)).toBe(1);
  await expect.poll(() => lock(rows.nth(6))).toBe(0);
  await expectFramed(third);
  expect(
    await page
      .getByRole("list")
      .evaluate((list) => list.getAnimations({ subtree: true }).length)
  ).toBe(0);
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("dialog", { name: "Innoreg Sp. z o.o." })
  ).toBeVisible();
});

test.describe("touch references", () => {
  test.use({ hasTouch: true });

  test("opens the author's note on request and stacks tappable references", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/references");
    test.skip(
      !(await page.evaluate(() => matchMedia("(hover: none)").matches)),
      "This engine does not emulate a touch-only pointer."
    );
    const title = page.getByRole("heading", { level: 1 });
    const note = page.getByText(/2023/).locator("..");
    const more = page.getByRole("button", { name: "Czytaj dalej" });
    const rows = page.getByRole("listitem").getByRole("button");
    await expect(rows).toHaveCount(8);
    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByText("Wybierz referencję")).toBeHidden();

    for (const [width, height, size] of [
      [390, 844, 100],
      [844, 390, 100],
      [320, 568, 100],
      [320, 568, 200],
    ] satisfies [number, number, number][]) {
      await page.setViewportSize({ width, height });
      await page.evaluate((percent) => {
        document.documentElement.style.fontSize = `${percent}%`;
      }, size);
      await expectNoOverflow(page);
      await expectWholeLogos(rows);
      const logo = await bounds(page.getByRole("banner").getByRole("img"));
      const heading = await bounds(title);
      expect(Math.abs(heading.x - logo.x)).toBeLessThanOrEqual(1);

      // Three lines of the note stay above the first reference.
      const opening = await bounds(note);
      const line = await note.evaluate((element) =>
        parseFloat(getComputedStyle(element).lineHeight)
      );
      expect(opening.height).toBeLessThanOrEqual(3 * line + 1);
      await expect(more).toHaveAttribute("aria-expanded", "false");
      expect((await bounds(more)).height).toBeGreaterThanOrEqual(44);

      let lastBottom = opening.y + opening.height;
      for (const row of await rows.all()) {
        const box = await bounds(row);
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(box.height).toBeGreaterThanOrEqual(44);
        expect(box.y).toBeGreaterThanOrEqual(lastBottom - 1);
        lastBottom = box.y + box.height;
        const mark = await bounds(row.locator("img"));
        expect(Math.abs(mark.x - heading.x)).toBeLessThanOrEqual(1);
        await expect(row.getByText("Pokaż dokument")).toHaveCSS("opacity", "1");
      }
    }

    const collapsed = await bounds(note);
    await more.tap();
    const less = page.getByRole("button", { name: "Zwiń" });
    await expect(less).toHaveAttribute("aria-expanded", "true");
    await expect(note).toContainText("w każdy projekt.");
    expect((await bounds(note)).height).toBeGreaterThan(2 * collapsed.height);
    expect((await bounds(rows.first())).y).toBeGreaterThan(
      (await bounds(less)).y
    );
    await expectNoOverflow(page);
    await less.tap();
    await expect(more).toHaveAttribute("aria-expanded", "false");
    expect((await bounds(note)).height).toBe(collapsed.height);

    await rows.nth(1).tap();
    await expect(
      page.getByRole("dialog", { name: "Waran Regały" })
    ).toBeVisible();
  });

  test("moves the frame from the first reference to the last as the page scrolls", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/references");
    test.skip(
      !(await page.evaluate(() => matchMedia("(hover: none)").matches)),
      "This engine does not emulate a touch-only pointer."
    );
    const rows = page.getByRole("listitem").getByRole("button");
    await expect(rows).toHaveCount(8);
    await page.evaluate(() => document.fonts.ready);
    const chosen = () =>
      rows.evaluateAll((buttons) =>
        buttons.flatMap((button, index) =>
          button.hasAttribute("data-locked") ? [index] : []
        )
      );

    for (const [width, height] of [
      [390, 844],
      [430, 932],
      [320, 568],
      [844, 390],
      [820, 1180],
    ] satisfies [number, number][]) {
      await page.setViewportSize({ width, height });
      await page.evaluate(() => scrollTo(0, 0));
      await expect.poll(chosen).toEqual([0]);
      await expectFramed(rows.first());
      expect(await lock(rows.nth(1))).toBe(0);

      const range = await page.evaluate(
        () => document.documentElement.scrollHeight - innerHeight
      );
      const order: number[] = [];
      for (let step = 1; step <= 48; step++) {
        await page.evaluate(
          async (top) => {
            scrollTo(0, top);
            await new Promise(requestAnimationFrame);
            await new Promise(requestAnimationFrame);
          },
          (range * step) / 48
        );
        const [index, ...others] = await chosen();
        expect(others).toEqual([]);
        if (index !== undefined) order.push(index);
      }
      // The frame never steps back and gives every reference its turn.
      expect(order).toEqual(order.toSorted((a, b) => a - b));
      expect(new Set(order).size).toBe(8);
      await expect.poll(chosen).toEqual([7]);
      await expectFramed(rows.last());
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => scrollTo(0, 0));
    await page.getByRole("button", { name: "Czytaj dalej" }).tap();
    await expect.poll(chosen).toEqual([0]);
    await expectFramed(rows.first());
  });
});
