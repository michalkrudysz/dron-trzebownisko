// Join a short word to its neighbour without changing the source copy, URLs
// or accessible names. The lookbehind also handles consecutive words like "i z".
const shortWord =
  /(?<=^|[\s([„“‘«"'…])([aAiIoOuUwWzZ]|(?:św|Św|ul|im|art|poz|No|Mr|\p{Lu})\.|St\.?|nr|PDF)\s+(?=\S)/gu;
const measure =
  /(\d)\s+(?=(?:km|cm|m|ha|kg|MB|s|metres|metrów|metry|sekund|seconds|roku|lat|hektara|hectares|tony|tonnes|milionów|million)(?!\p{L}))/gu;
const dayAndMonth =
  /(\d)\s+(?=(?:stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia|January|February|March|April|May|June|July|August|September|October|November|December)(?!\p{L}))/gu;

export function typeset(text: string) {
  return text
    .replace(shortWord, "$1\u00a0")
    .replace(measure, "$1\u00a0")
    .replace(dayAndMonth, "$1\u00a0")
    .replace(/(\d)\s+×\s+(?=\d)/gu, "$1\u00a0×\u00a0");
}
