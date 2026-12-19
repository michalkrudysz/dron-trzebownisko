import type { AnswerState, UserAnswer } from "../types/quiz";
import QuizEnd from "../components/QuizEnd";
import classes from "./Quiz.module.scss";
import { useState, useEffect, useCallback, useRef } from "react";
import QUESTIONS from "../../data/questions";
import Question from "../components/Question";
import { useLanguage } from "../store/language/languageContext";
import Loading from "./Loading";

export default function Quiz() {
  const [loadedImages, setLoadedImages] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [answerState, setAnswerState] = useState<AnswerState>("");
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const feedbackTimer = useRef<number | null>(null);
  const { language } = useLanguage();

  const activeQuestionIndex =
    answerState === "" ? userAnswers.length : userAnswers.length - 1;
  const question = QUESTIONS[activeQuestionIndex];

  useEffect(() => {
    return () => {
      if (feedbackTimer.current !== null) clearTimeout(feedbackTimer.current);
    };
  }, []);

  useEffect(() => {
    const loadImage = (imageSrc: string) =>
      new Promise<{ src: string; id: string }>((resolve, reject) => {
        const img = new Image();
        img.src = imageSrc;
        img.onload = () => resolve({ src: img.src, id: imageSrc });
        img.onerror = reject;
      });

    const loadImagesAsync = async () => {
      const startTime = Date.now();

      try {
        const imagePromises = QUESTIONS.map((question) =>
          loadImage(question.image)
        );
        const images = await Promise.all(imagePromises);
        const imagesMap = images.reduce<Record<string, string>>(
          (acc, image) => {
            acc[image.id] = image.src;
            return acc;
          },
          {}
        );

        const elapsedTime = Date.now() - startTime;
        if (elapsedTime < 1000) {
          await new Promise<void>((resolve) =>
            setTimeout(resolve, 1000 - elapsedTime)
          );
        }

        setLoadedImages(imagesMap);
      } catch (error) {
        console.error("Error loading images:", error);
      } finally {
        setIsLoading(false);
      }
    };

    void loadImagesAsync();
  }, []);

  const handleAnswerClick = useCallback(
    (answer: UserAnswer) => {
      if (!question || answerState !== "") {
        return;
      }
      setAnswerState("answered");
      setUserAnswers((prevUserAnswers) => [...prevUserAnswers, answer]);

      feedbackTimer.current = window.setTimeout(() => {
        const correctAnswer =
          language === "EN" ? question.answersEN[0] : question.answersPL[0];
        const newState = answer === correctAnswer ? "correctly" : "incorrectly";
        setAnswerState(newState);

        feedbackTimer.current = window.setTimeout(() => {
          setAnswerState("");
        }, 2000);
      }, 1000);
    },
    [question, answerState, language]
  );

  const handleSkipAnswer = useCallback(
    () => handleAnswerClick(null),
    [handleAnswerClick]
  );

  if (isLoading) {
    return <Loading />;
  }

  if (!question) {
    return <QuizEnd userAnswers={userAnswers} questions={QUESTIONS} />;
  }

  const imageSrc = loadedImages[question.image];

  return (
    <>
      <Question
        questionText={language === "EN" ? question.textEN : question.textPL}
        answers={language === "EN" ? question.answersEN : question.answersPL}
        onSelectAnswer={handleAnswerClick}
        activeQuestionIndex={activeQuestionIndex}
        handleSkipAnswer={handleSkipAnswer}
        answerState={answerState}
        userAnswers={userAnswers}
        imageSrc={imageSrc}
        imageAlt={language === "EN" ? question.altEN : question.altPL}
      />
      <div className={classes["shadow"]}></div>
    </>
  );
}
