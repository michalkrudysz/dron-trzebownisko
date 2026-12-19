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
    query: "?w=512;1024&format=webp&quality=84&as=srcset",
  }
);

const variants = new Map(
  Object.entries(images).map(([path, url]) => [url, previews[path]])
);

export function previewSources(src: string) {
  return variants.get(src);
}

export function thumbnail(src: string) {
  return previewSources(src)?.split(" ", 1)[0];
}

function loadOriginal({ currentTarget }: SyntheticEvent<HTMLImageElement>) {
  currentTarget.removeAttribute("srcset");
}

export function previewImage(src: string, sizes?: string) {
  return {
    sizes,
    srcSet: sizes ? previewSources(src) : thumbnail(src),
    src,
    onError: loadOriginal,
  };
}

export const quizPhotoSizes =
  "(min-width: 60rem) min(50vw, 39rem), (max-height: 27rem) 53svh, min(94vw, 34rem)";
