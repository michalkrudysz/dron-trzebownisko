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
      const letters = /(?<![\p{L}\d’.'-])[aAiIoOuUwWzZ]\s+(?=\S)/gu;
      for (const match of text.matchAll(letters)) {
        const first = match.index;
        const next = first + match[0].length;
        range.setStart(node, first);
        range.setEnd(node, next + 1);
        const boxes = range.getClientRects();
        if (boxes.length === 0) continue;
        const top = boxes[0]?.top;
        const split = Array.from(boxes).some((rect) => rect.top !== top);
        if (split || match[0][1] !== "\u00a0")
          problems.push(text.slice(first, next + 25));
      }
    }
    return problems;
  });
  expect(dangling).toEqual([]);
}
