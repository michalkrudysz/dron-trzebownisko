import { useState } from "react";
import type { AnswerState, UserAnswer } from "../types/quiz";
import classes from "../pages/Quiz.module.scss";

interface AnswersProps {
  answers: readonly string[];
  selectedAnswer: UserAnswer | undefined;
  answerState: AnswerState;
  onSelect: (answer: string) => void;
}

export default function Answers({
  answers,
  selectedAnswer,
  answerState,
  onSelect,
}: AnswersProps) {
  const [shuffledAnswers] = useState(() =>
    [...answers].sort(() => Math.random() - 0.5)
  );

  return (
    <ul className={classes.answers}>
      {shuffledAnswers.map((answer) => {
        const isSelected = selectedAnswer === answer;
        const cssClasses =
          isSelected && answerState ? classes[answerState] : "";

        return (
          <li key={answer} className={classes.answer}>
            <button onClick={() => onSelect(answer)} className={cssClasses}>
              {answer}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
