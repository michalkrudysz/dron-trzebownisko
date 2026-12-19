import { useCallback, useEffect, useRef, useState } from "react";
import { usePageStatus } from "../utils/usePageStatus";
import type { QuizQuestion } from "../../data/questions";
import QUIZ_CONTENT from "../../data/quizContent";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import type { Result, Selection } from "../types/quiz";
import { previewImage, quizPhotoSizes } from "../utils/previewSources";
import { useQuizHeading } from "../utils/useQuizHeading";
import Answers from "./Answers";
import QuestionTimer from "./QuestionTimer";
import classes from "./Question.module.scss";

const feedbackDelay = 1000;
const feedbackDuration = 2000;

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
  const paused = usePageStatus() !== "ready";
  const [selection, setSelection] = useState<Selection | null>(null);
  const [revealed, setRevealed] = useState(false);
  const feedbackLeft = useRef(feedbackDelay + feedbackDuration);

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
    if (!selection || paused) return;
    const remaining = feedbackLeft.current;
    const end = Date.now() + remaining;
    const reveal = window.setTimeout(
      () => setRevealed(true),
      Math.max(0, remaining - feedbackDuration)
    );
    const advance = window.setTimeout(
      () => onComplete(selection.result),
      remaining
    );
    return () => {
      feedbackLeft.current = Math.max(0, end - Date.now());
      clearTimeout(reveal);
      clearTimeout(advance);
    };
  }, [selection, onComplete, paused]);

  function status() {
    if (!selection) return `${content.question} ${number} / ${total}`;
    if (selection.result === "skipped" || revealed)
      return content.feedback[selection.result];
    return content.selected;
  }

  return (
    <section className={classes.quiz}>
      <div className={classes.top}>
        <span role="status">
          {status()}
          {revealed && selection?.result !== "correct" && (
            <span className={classes.answerForReader}>
              {" "}
              {language === "PL"
                ? "Poprawna odpowiedź to"
                : "The correct answer is"}{" "}
              {question.answers[0][language]}.
            </span>
          )}
        </span>
        {timed ? (
          <QuestionTimer
            stopped={selection !== null || paused}
            onTimeout={skip}
          />
        ) : (
          <span>{content.untimed}</span>
        )}
      </div>
      <img
        className={classes.photo}
        {...previewImage(question.image, quizPhotoSizes)}
        alt={question.alt[language]}
        width="1920"
        height="1080"
      />
      <div>
        <h1 className={classes.title} ref={heading} tabIndex={-1}>
          {typeset(question.prompt[language])}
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
