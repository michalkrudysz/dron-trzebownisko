import { useEffect, useRef, useState } from "react";
import QUIZ_CONTENT from "../../data/quizContent";
import { useLanguage } from "../store/language/languageContext";
import classes from "./Question.module.scss";

type QuestionTimerProps = {
  stopped: boolean;
  onTimeout: () => void;
};

const duration = 10000;

export default function QuestionTimer({
  stopped,
  onTimeout,
}: QuestionTimerProps) {
  const { language } = useLanguage();
  const [remaining, setRemaining] = useState(duration);
  const timeLeft = useRef(duration);

  useEffect(() => {
    if (stopped) return;
    const end = Date.now() + timeLeft.current;
    const interval = window.setInterval(() => {
      setRemaining(Math.max(0, end - Date.now()));
    }, 1000);
    const deadline = window.setTimeout(() => {
      setRemaining(0);
      onTimeout();
    }, timeLeft.current);
    return () => {
      timeLeft.current = Math.max(0, end - Date.now());
      clearInterval(interval);
      clearTimeout(deadline);
    };
  }, [onTimeout, stopped]);

  const seconds = Math.ceil(remaining / 1000);
  return (
    <div className={classes.time}>
      <progress
        max={duration}
        value={remaining}
        aria-label={QUIZ_CONTENT[language].timer}
        aria-valuetext={`${seconds} s`}
      />
      <span aria-hidden="true">{seconds} s</span>
    </div>
  );
}
