// Join a short word to its neighbour without changing the source copy, URLs
// or accessible names. The lookbehind also handles consecutive words like "i z".
const shortWord =
  /(?<=^|[\s([„“‘«"'…])([aAiIoOuUwWzZ]|(?:św|Św|ul|im|poz|No|Mr|St|\p{Lu})\.|nr|PDF)\s+(?=\S)/gu;
const measure =
  /(\d)\s+(?=(?:km|cm|m|ha|kg|MB|s|metres|metrów|metry|sekund|seconds|roku)(?!\p{L}))/gu;

export function typeset(text: string) {
  return text
    .replace(shortWord, "$1\u00a0")
    .replace(measure, "$1\u00a0")
    .replace(/(\d)\s+×\s+(?=\d)/gu, "$1\u00a0×\u00a0");
}
