import type { Localized } from "./language";
import type { Result } from "../src/types/quiz";

type QuizCopy = {
  question: string;
  timer: string;
  untimed: string;
  selected: string;
  feedback: Record<Result, string>;
  summary: string;
  labels: Record<Result, string>;
  sources: string;
  home: string;
  retry: string;
};

const QUIZ_CONTENT = {
  PL: {
    question: "Pytanie",
    timer: "Pozostały czas",
    untimed: "Bez limitu czasu",
    selected: "Wybrano",
    feedback: {
      correct: "Dobra odpowiedź!",
      incorrect: "Błędna odpowiedź",
      skipped: "Czas minął",
    },
    summary: "Twój wynik",
    labels: { correct: "Poprawne", skipped: "Pominięte", incorrect: "Błędne" },
    sources: "Odpowiedzi i źródła",
    home: "Strona główna",
    retry: "Powtórz test",
  },
  EN: {
    question: "Question",
    timer: "Time left",
    untimed: "No time limit",
    selected: "Selected",
    feedback: {
      correct: "Correct!",
      incorrect: "Incorrect",
      skipped: "Time’s up",
    },
    summary: "Your score",
    labels: { correct: "Correct", skipped: "Skipped", incorrect: "Incorrect" },
    sources: "Answers and sources",
    home: "Home",
    retry: "Try again",
  },
} satisfies Localized<QuizCopy>;

export default QUIZ_CONTENT;
