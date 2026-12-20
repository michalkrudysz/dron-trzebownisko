// The dialog shows each reference letter as a WebP sized for the screen.
// The original scan stays behind the "open in a new tab" link.
const originals = import.meta.glob<string>(
  "../assets/company-logos/*-reference.jpg",
  { eager: true, import: "default" }
);
const scans = import.meta.glob<string>(
  "../assets/company-logos/*-reference.jpg",
  {
    eager: true,
    import: "default",
    query: "?w=1400&format=webp&quality=82",
  }
);

const variants = new Map(
  Object.entries(originals).map(([path, url]) => [url, scans[path]])
);

export function scanImage(original: string) {
  return variants.get(original) ?? original;
}
