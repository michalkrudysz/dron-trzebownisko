export type Result = "correct" | "incorrect" | "skipped";

export type Selection =
  | { result: "correct" | "incorrect"; index: number }
  | { result: "skipped"; index: null };
