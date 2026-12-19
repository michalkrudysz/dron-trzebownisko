import { useState } from "react";
import type { QuizQuestion } from "../../data/questions";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import type { Selection } from "../types/quiz";
import { shuffle } from "../utils/shuffle";
import classes from "./Question.module.scss";

type AnswersProps = {
  answers: QuizQuestion["answers"];
  selection: Selection | null;
  revealed: boolean;
  onSelect: (index: number) => void;
};

export default function Answers({
  answers,
  selection,
  revealed,
  onSelect,
}: AnswersProps) {
  const { language } = useLanguage();
  const [choices] = useState(() =>
    shuffle(answers.map((answer, index) => ({ answer, index })))
  );

  return (
    <ul className={classes.answers}>
      {choices.map(({ answer, index }) => {
        const selected = index === selection?.index;
        const showCorrect = revealed && index === 0;
        const showError = revealed && selected && !showCorrect;
        return (
          <li key={index}>
            <button
              type="button"
              disabled={selection !== null}
              data-selected={selected}
              data-correct={showCorrect}
              data-incorrect={showError}
              onClick={() => onSelect(index)}
            >
              <span aria-hidden="true">
                {showCorrect ? "✓" : showError ? "×" : selected ? "●" : ""}
              </span>
              {typeset(answer[language])}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
