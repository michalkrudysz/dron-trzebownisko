import { useCallback, useState } from "react";
import { useSearchParams } from "react-router-dom";
import QUESTIONS from "../../data/questions";
import Question from "../components/Question";
import QuizEnd from "../components/QuizEnd";
import type { Result } from "../types/quiz";
import { previewImage, quizPhotoSizes } from "../utils/previewSources";

export default function Quiz() {
  const [results, setResults] = useState<Result[]>([]);
  const [params] = useSearchParams();
  const question = QUESTIONS[results.length];

  const complete = useCallback((result: Result) => {
    setResults((previous) => [...previous, result]);
  }, []);

  if (!question)
    return <QuizEnd results={results} onRetry={() => setResults([])} />;

  return (
    <>
      <Question
        key={question.id}
        question={question}
        number={results.length + 1}
        total={QUESTIONS.length}
        timed={params.get("timer") !== "off"}
        onComplete={complete}
      />
      <div hidden>
        {QUESTIONS.slice(1).map(({ id, image }) => (
          <img key={id} alt="" {...previewImage(image, quizPhotoSizes)} />
        ))}
      </div>
    </>
  );
}
