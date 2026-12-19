import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import QUESTIONS from "../../data/questions";
import Question from "../components/Question";
import QuizEnd from "../components/QuizEnd";
import type { Result } from "../types/quiz";
import { previewSources, quizPhotoSizes } from "../utils/previewSources";
import Loading from "./Loading";

export default function Quiz() {
  const [results, setResults] = useState<Result[]>([]);
  const [ready, setReady] = useState(false);
  const [params] = useSearchParams();
  const question = QUESTIONS[results.length];

  useEffect(() => {
    let active = true;
    const images = QUESTIONS.map(({ image }) => {
      const photo = new Image();
      photo.sizes = quizPhotoSizes;
      photo.srcset = previewSources(image) ?? "";
      photo.src = image;
      return photo.decode();
    });
    void Promise.allSettled(images).then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const complete = useCallback((result: Result) => {
    setResults((previous) => [...previous, result]);
  }, []);

  if (!ready) return <Loading />;
  if (!question)
    return <QuizEnd results={results} onRetry={() => setResults([])} />;

  return (
    <Question
      key={question.id}
      question={question}
      number={results.length + 1}
      total={QUESTIONS.length}
      timed={params.get("timer") !== "off"}
      onComplete={complete}
    />
  );
}
