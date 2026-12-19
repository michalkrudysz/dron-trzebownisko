import { paths } from "../paths";
import type { QuizQuestion } from "../../data/questions";
import type { UserAnswer } from "../types/quiz";
import classes from "./QuizEnd.module.scss";
import { useLanguage } from "../store/language/languageContext";
import { useNavigate } from "react-router-dom";

import QUIZ_CONTENT from "../../data/quizContent";

type QuizEndProps = {
  userAnswers: readonly UserAnswer[];
  questions: readonly QuizQuestion[];
};

export default function QuizEnd({ userAnswers, questions }: QuizEndProps) {
  const { language } = useLanguage();
  const navigate = useNavigate();

  const totalQuestions = questions.length;
  const correctAnswers = questions.filter((question, index) => {
    const correctAnswer =
      language === "EN" ? question.answersEN[0] : question.answersPL[0];
    return userAnswers[index] === correctAnswer;
  }).length;
  const skippedAnswers = userAnswers.filter((answer) => answer === null).length;
  const incorrectAnswers = totalQuestions - correctAnswers - skippedAnswers;

  const correctPercentage = (correctAnswers / totalQuestions) * 100;
  const skippedPercentage = (skippedAnswers / totalQuestions) * 100;
  const incorrectPercentage = (incorrectAnswers / totalQuestions) * 100;

  const content = QUIZ_CONTENT[language];

  const handleRetryQuiz = () => {
    navigate(paths.quizReset);
    setTimeout(() => {
      navigate(paths.quiz);
    }, 0);
  };

  const backToHome = () => {
    navigate(paths.home);
  };

  return (
    <>
      <div className={classes.summary}>
        <h1 className={classes.title}>
          <span className={classes.strong}>{content.congrats}</span>{" "}
          {content.congratsText}
        </h1>
        <h2 className={classes["summary-results"]}>{content.resultsSummary}</h2>
        <div className={classes.results}>
          <p className={classes.paragraph}>
            <strong className={classes.text}>{content.correctAnswers}:</strong>
            <span className={classes.score}>
              {" "}
              {correctAnswers} ({correctPercentage.toFixed(2)}%)
            </span>
          </p>
          <p className={classes.paragraph}>
            <strong className={classes.text}>{content.skippedAnswers}:</strong>
            <span className={classes.score}>
              {" "}
              {skippedAnswers} ({skippedPercentage.toFixed(2)}%)
            </span>
          </p>
          <p className={classes.paragraph}>
            <strong className={classes.text}>
              {content.incorrectAnswers}:
            </strong>
            <span className={classes.score}>
              {" "}
              {incorrectAnswers} ({incorrectPercentage.toFixed(2)}%)
            </span>
          </p>
        </div>
        <div className={classes.buttons}>
          <button onClick={backToHome} className={classes.button}>
            {content.returnButton}
          </button>
          <button onClick={handleRetryQuiz} className={classes.button}>
            {content.retryButton}
          </button>
        </div>
      </div>

      <div className={classes["shadow"]}></div>
    </>
  );
}
