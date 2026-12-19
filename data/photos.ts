import type { Localized } from "./language";
import type { Source } from "./source";

export type Photo = {
  src: string;
  alt: Localized<string>;
  year: number;
  info: Localized<string>;
  sources: readonly [Source, ...Source[]];
};
