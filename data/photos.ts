import type { Localized } from "./language";

type Source = {
  label: string;
  url: `http${"" | "s"}://${string}`;
};

export type Photo = {
  src: string;
  alt: Localized<string>;
  year: number;
  info: Localized<string>;
  sources?: readonly Source[];
};
