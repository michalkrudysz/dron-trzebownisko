import { expect, type Locator } from "@playwright/test";
import { typeset } from "../src/utils/typography.ts";

export async function expectJoinedWords(scope: Locator) {
  const { phrases, broken } = await scope.evaluate((root) => {
    const texts = new Set<string>();
    const problems: string[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!(node instanceof Text)) continue;
      // Reader-only feedback is clipped to a single pixel and has no visible lines.
      const parent = node.parentElement;
      if (
        parent &&
        parent.offsetWidth <= 1 &&
        getComputedStyle(parent).overflow === "hidden"
      )
        continue;
      const text = node.data;
      if (/\S\s+\S/u.test(text)) texts.add(text);
      // Measure the actual lines as well as the non-breaking spaces. An
      // emergency wrap can separate two characters even across a hard space.
      const breaksLine = (start: number, end: number) => {
        range.setStart(node, start);
        range.setEnd(node, end);
        const boxes = Array.from(range.getClientRects());
        return boxes.some((rect) => rect.top !== boxes[0]?.top);
      };
      for (const match of text.matchAll(/(?<=\S)\u00a0(?=\S)/gu)) {
        const space = match.index;
        if (breaksLine(space - 1, space + 2))
          problems.push(text.slice(Math.max(0, space - 15), space + 25));
      }
      // A hyphen and an explicit <wbr> are valid breaks inside a compound.
      for (const match of text.matchAll(/drontrzebownisko\.pl|\p{L}{6,}/gu)) {
        if (breaksLine(match.index, match.index + match[0].length))
          problems.push(match[0]);
      }
    }
    return { phrases: [...texts], broken: problems };
  });
  // Every text node should already include the required non-breaking spaces.
  expect(phrases.filter((text) => typeset(text) !== text)).toEqual([]);
  expect(broken).toEqual([]);
}
