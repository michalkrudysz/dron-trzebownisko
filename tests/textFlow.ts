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
      const breaksLine = () => {
        // WebKit rounds adjacent text nodes to slightly different subpixels.
        const [first, ...rest] = Array.from(range.getClientRects());
        return first && rest.some((box) => Math.abs(box.top - first.top) > 1);
      };
      // JSX can put a year or countdown in a separate text node.
      for (const { index } of text.matchAll(/\u00a0/gu)) {
        const left = index === 0 ? node.previousSibling : node;
        const right = index + 1 === text.length ? node.nextSibling : node;
        if (!(left instanceof Text && right instanceof Text)) continue;
        if (!left.length || !right.length) continue;
        range.setStart(left, (left === node ? index : left.length) - 1);
        range.setEnd(right, right === node ? index + 2 : 1);
        if (breaksLine()) problems.push(node.wholeText);
      }
      // A hyphen and an explicit <wbr> are valid breaks inside a compound.
      for (const match of text.matchAll(/drontrzebownisko\.pl|\p{L}{6,}/gu)) {
        range.setStart(node, match.index);
        range.setEnd(node, match.index + match[0].length);
        if (breaksLine()) problems.push(match[0]);
      }
    }
    return { phrases: [...texts], broken: problems };
  });
  // Every text node should already include the required non-breaking spaces.
  expect(phrases.filter((text) => typeset(text) !== text)).toEqual([]);
  expect(broken).toEqual([]);
}
