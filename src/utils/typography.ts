// Join a short word to its neighbour without changing the source copy, URLs
// or accessible names. The lookbehind also handles consecutive words like "i z".
const shortWord =
  /(?<=^|[\s([„“‘«"'…])([aAiIoOuUwWzZ]|(?:św|Św|ul|im|art|poz|No|Mr|\p{Lu})\.|St\.?|nr|PDF)\s+(?=\S)/gu;
const historicalPeriod = /\b([IVX]+)\s+(?=wieku\b|wojn\p{L}+)/gu;
const nameWithNumeral = /(\p{Lu}\p{Ll}+)\s+(?=[IVX]{2,}(?:[.,]|\s|$))/gu;
const measure =
  /(\d)\s+(?=(?:km|cm|m|ha|kg|MB|s|metres|metra|metrów|metry|sekund|seconds|roku|lat|hektara|hectares|tony|tonnes|milionów|million)(?!\p{L}))/gu;
const dayAndMonth =
  /(\d)\s+(?=(?:stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia|January|February|March|April|May|June|July|August|September|October|November|December)(?!\p{L}))/gu;

// The same copy is typeset again on every render, so keep each result.
const typesetResults = new Map<string, string>();

export function typeset(text: string) {
  let result = typesetResults.get(text);
  if (result === undefined) {
    result = join(text);
    typesetResults.set(text, result);
  }
  return result;
}

function join(text: string) {
  return text
    .replace(shortWord, "$1\u00a0")
    .replace(historicalPeriod, "$1\u00a0")
    .replace(nameWithNumeral, "$1\u00a0")
    .replace(measure, "$1\u00a0")
    .replace(dayAndMonth, "$1\u00a0")
    .replace(/(\d)\s+×\s+(?=\d)/gu, "$1\u00a0×\u00a0");
}
