import type { SyntheticEvent } from "react";

const images = import.meta.glob<string>(
  "../assets/{municipality-of-trzebownisko,portfolio}/**/*.png",
  { eager: true, import: "default" }
);
const previews = import.meta.glob<string>(
  "../assets/{municipality-of-trzebownisko,portfolio}/**/*.png",
  {
    eager: true,
    import: "default",
    query: "?w=512;1024&format=webp&quality=84&as=srcset",
  }
);

// The viewer shows the full frame as WebP and keeps the PNG as its fallback.
const fullImages = import.meta.glob<string>(
  "../assets/{municipality-of-trzebownisko,portfolio}/**/*.png",
  { eager: true, import: "default", query: "?format=webp&quality=86" }
);

const variants = new Map(
  Object.entries(images).map(([path, url]) => [url, previews[path]])
);
const fullVariants = new Map(
  Object.entries(images).map(([path, url]) => [url, fullImages[path]])
);

export function fullImage(src: string) {
  return fullVariants.get(src) ?? src;
}

export function thumbnail(src: string) {
  return variants.get(src)?.split(" ", 1)[0];
}

function loadOriginal({ currentTarget }: SyntheticEvent<HTMLImageElement>) {
  currentTarget.removeAttribute("srcset");
}

export function previewImage(src: string, sizes?: string) {
  return {
    sizes,
    srcSet: sizes ? variants.get(src) : thumbnail(src),
    src,
    onError: loadOriginal,
  };
}

export const quizPhotoSizes =
  "(min-width: 60rem) min(50vw, 39rem), (max-height: 27rem) 53svh, min(94vw, 34rem)";
