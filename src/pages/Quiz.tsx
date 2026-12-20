import { useCallback, useState } from "react";
import QUESTIONS from "../../data/questions";
import Question from "../components/Question";
import QuizEnd from "../components/QuizEnd";
import type { Result } from "../types/quiz";
import { previewImage, quizPhotoSizes } from "../utils/previewSources";
import { usePageStatus } from "../utils/usePageStatus";

export default function Quiz() {
  const [results, setResults] = useState<Result[]>([]);
  const question = QUESTIONS[results.length];
  // Fetch the later photos only once the first question is on screen.
  const preload = usePageStatus() !== "loading";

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
        onComplete={complete}
      />
      {preload && (
        <div hidden>
          {QUESTIONS.slice(1).map(({ id, image }) => (
            <img key={id} alt="" {...previewImage(image, quizPhotoSizes)} />
          ))}
        </div>
      )}
    </>
  );
}
