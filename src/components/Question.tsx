import { useCallback, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { QuizQuestion } from "../../data/questions";
import QUIZ_CONTENT from "../../data/quizContent";
import { useLanguage } from "../store/language/languageContext";
import type { Result, Selection } from "../types/quiz";
import { previewSources, quizPhotoSizes } from "../utils/previewSources";
import { useQuizHeading } from "../utils/useQuizHeading";
import Answers from "./Answers";
import QuestionTimer from "./QuestionTimer";
import classes from "./Question.module.scss";

type QuestionProps = {
  question: QuizQuestion;
  number: number;
  total: number;
  timed: boolean;
  onComplete: (result: Result) => void;
};

export default function Question({
  question,
  number,
  total,
  timed,
  onComplete,
}: QuestionProps) {
  const { language } = useLanguage();
  const content = QUIZ_CONTENT[language];
  const heading = useQuizHeading();
  const menuOpen = useOutletContext<boolean>();
  const [selection, setSelection] = useState<Selection | null>(null);
  const [revealed, setRevealed] = useState(false);

  const skip = useCallback(() => {
    setSelection((current) => current ?? { result: "skipped", index: null });
  }, []);

  function select(index: number) {
    setSelection(
      (current) =>
        current ?? { index, result: index === 0 ? "correct" : "incorrect" }
    );
  }

  useEffect(() => {
    if (!selection || menuOpen) return;
    const reveal = window.setTimeout(() => setRevealed(true), 1000);
    const advance = window.setTimeout(() => onComplete(selection.result), 3000);
    return () => {
      clearTimeout(reveal);
      clearTimeout(advance);
    };
  }, [selection, onComplete, menuOpen]);

  function status() {
    if (!selection) return `${content.question} ${number} / ${total}`;
    if (selection.result === "skipped" || revealed)
      return content.feedback[selection.result];
    return content.selected;
  }

  return (
    <section className={classes.quiz}>
      <div className={classes.top}>
        <span role="status">{status()}</span>
        {timed ? (
          <QuestionTimer
            stopped={selection !== null || menuOpen}
            onTimeout={skip}
          />
        ) : (
          <span>{content.untimed}</span>
        )}
      </div>
      <img
        className={classes.photo}
        sizes={quizPhotoSizes}
        srcSet={previewSources(question.image)}
        src={question.image}
        alt={question.alt[language]}
        width="1920"
        height="1080"
      />
      <div>
        <h1 className={classes.title} ref={heading} tabIndex={-1}>
          {question.prompt[language]}
        </h1>
        <Answers
          answers={question.answers}
          selection={selection}
          revealed={revealed}
          onSelect={select}
        />
      </div>
    </section>
  );
}
