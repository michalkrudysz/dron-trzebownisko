import type { Localized } from "./language";

interface QuizCopy {
  congrats: string;
  congratsText: string;
  resultsSummary: string;
  correctAnswers: string;
  skippedAnswers: string;
  incorrectAnswers: string;
  returnButton: string;
  retryButton: string;
}

const QUIZ_CONTENT = {
  PL: {
    congrats: "Brawo!",
    congratsText: "Ukończyłeś test dotyczący wiedzy o Gminie Trzebownisko!",
    resultsSummary: "Podsumowanie wyników",
    correctAnswers: "Poprawne odpowiedzi",
    skippedAnswers: "Pominięte odpowiedzi",
    incorrectAnswers: "Niepoprawne odpowiedzi",
    returnButton: "Powrót do strony głównej",
    retryButton: "Powtórz test",
  },
  EN: {
    congrats: "Congrats!",
    congratsText: "You've finished the Trzebownisko Municipality quiz!",
    resultsSummary: "Score Breakdown",
    correctAnswers: "Correct answers",
    skippedAnswers: "Skipped answers",
    incorrectAnswers: "Incorrect answers",
    returnButton: "Back to Home",
    retryButton: "Give it Another Go",
  },
} satisfies Localized<QuizCopy>;

export default QUIZ_CONTENT;
