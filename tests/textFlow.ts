import { expect, type Locator } from "@playwright/test";

export async function expectJoinedWords(scope: Locator) {
  const dangling = await scope.evaluate((root) => {
    const problems: string[] = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!(node instanceof Text)) continue;
      const text = node.data;
      // Measure the actual lines as well as the non-breaking spaces. An
      // emergency wrap can separate two characters even across a hard space.
      const breaksLine = (start: number, end: number) => {
        range.setStart(node, start);
        range.setEnd(node, end);
        const boxes = Array.from(range.getClientRects());
        return boxes.some((rect) => rect.top !== boxes[0]?.top);
      };
      const letters = /(?<![\p{L}\d’.'-])[aAiIoOuUwWzZ]\s+(?=\S)/gu;
      for (const match of text.matchAll(letters)) {
        const first = match.index;
        const next = first + match[0].length;
        if (match[0][1] !== "\u00a0" || breaksLine(first, next + 1))
          problems.push(text.slice(first, next + 25));
      }
      // A hyphen and an explicit <wbr> are valid breaks inside a compound.
      for (const match of text.matchAll(/drontrzebownisko\.pl|\p{L}{6,}/gu)) {
        if (breaksLine(match.index, match.index + match[0].length))
          problems.push(match[0]);
      }
    }
    return problems;
  });
  expect(dangling).toEqual([]);
}
