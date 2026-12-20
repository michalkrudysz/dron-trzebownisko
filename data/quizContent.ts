import type { Localized } from "./language";
import type { Result } from "../src/types/quiz";

type QuizCopy = {
  question: string;
  timer: string;
  selected: string;
  feedback: Record<Result, string>;
  summary: string;
  labels: Record<Result, string>;
  sources: string;
  correctAnswer: string;
  retry: string;
};

const QUIZ_CONTENT = {
  PL: {
    question: "Pytanie",
    timer: "Pozostały czas",
    selected: "Wybrano",
    feedback: {
      correct: "Dobrze!",
      incorrect: "Niepoprawnie",
      skipped: "Czas minął",
    },
    summary: "Twój wynik",
    labels: { correct: "Poprawne", skipped: "Pominięte", incorrect: "Błędne" },
    sources: "Odpowiedzi i źródła",
    correctAnswer: "Poprawna odpowiedź to",
    retry: "Powtórz test",
  },
  EN: {
    question: "Question",
    timer: "Time left",
    selected: "Selected",
    feedback: {
      correct: "Correct!",
      incorrect: "Incorrect",
      skipped: "Time’s up",
    },
    summary: "Your score",
    labels: { correct: "Correct", skipped: "Skipped", incorrect: "Incorrect" },
    sources: "Answers and sources",
    correctAnswer: "The correct answer is",
    retry: "Try again",
  },
} satisfies Localized<QuizCopy>;

export default QUIZ_CONTENT;
