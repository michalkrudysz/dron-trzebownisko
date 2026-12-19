export const paths = {
  home: "/",
  portfolio: "/portfolio",
  references: "/references",
  discover: "/discover",
  quiz: "/quiz",
  quizReset: "/quiz-reset",
} satisfies Record<string, `/${string}`>;

export const navigationPages = [
  "home",
  "portfolio",
  "references",
  "discover",
] satisfies (keyof typeof paths)[];
