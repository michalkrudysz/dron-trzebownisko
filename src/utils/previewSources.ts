import type { SyntheticEvent } from "react";

const images = import.meta.glob<string>(
  [
    "../assets/{municipality-of-trzebownisko,portfolio}/**/*.png",
    "!../assets/portfolio/round-footbridge-2018-2.png",
  ],
  { eager: true, import: "default" }
);
const previews = import.meta.glob<string>(
  [
    "../assets/{municipality-of-trzebownisko,portfolio}/**/*.png",
    "!../assets/portfolio/round-footbridge-2018-2.png",
  ],
  {
    eager: true,
    import: "default",
    query: "?w=672;1280&format=webp&quality=90&as=srcset",
  }
);

const variants = new Map(
  Object.entries(images).map(([path, url]) => [url, previews[path]])
);

export function previewSources(src: string) {
  return variants.get(src);
}

function loadOriginal({ currentTarget }: SyntheticEvent<HTMLImageElement>) {
  currentTarget.removeAttribute("srcset");
}

export function previewImage(src: string) {
  return { srcSet: previewSources(src), src, onError: loadOriginal };
}

export const quizPhotoSizes =
  "(min-width: 60rem) min(50vw, 39rem), (max-height: 27rem) 53svh, min(94vw, 34rem)";
