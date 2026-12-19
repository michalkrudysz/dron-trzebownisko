import { useEffect, useRef, useState } from "react";
import QUIZ_CONTENT from "../../data/quizContent";
import { useLanguage } from "../store/language/languageContext";
import classes from "./Question.module.scss";

type QuestionTimerProps = {
  stopped: boolean;
  onTimeout: () => void;
};

const duration = 10000;
function nextTick(ms: number) {
  const part = ms % 1000;
  return part === 0 ? Math.min(ms, 1000) : part;
}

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
    // Keep ticks aligned with whole seconds even across short menu pauses.
    let timer = window.setTimeout(tick, nextTick(timeLeft.current));
    function tick() {
      const left = Math.max(0, end - Date.now());
      setRemaining(left);
      if (!left) {
        onTimeout();
        return;
      }
      timer = window.setTimeout(tick, nextTick(left));
    }
    return () => {
      timeLeft.current = Math.max(0, end - Date.now());
      clearTimeout(timer);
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
      <span aria-hidden="true">{seconds}&nbsp;s</span>
    </div>
  );
}
