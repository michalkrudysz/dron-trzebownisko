import { Link } from "react-router-dom";
import NAVIGATION_CONTENT from "../../data/navigationContent";
import QUESTIONS from "../../data/questions";
import QUIZ_CONTENT from "../../data/quizContent";
import { paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import type { Result } from "../types/quiz";
import { useQuizHeading } from "../utils/useQuizHeading";
import SourceLink from "./SourceLink";
import links from "./NavLink.module.scss";
import classes from "./QuizEnd.module.scss";

type QuizEndProps = {
  results: readonly Result[];
  onRetry: () => void;
};

const categories = ["correct", "skipped", "incorrect"] satisfies Result[];

export default function QuizEnd({ results, onRetry }: QuizEndProps) {
  const { language } = useLanguage();
  const content = QUIZ_CONTENT[language];
  const heading = useQuizHeading();
  const percentage = new Intl.NumberFormat(language, {
    style: "percent",
    minimumFractionDigits: 2,
  });

  return (
    <section className={classes.summary}>
      <h1 ref={heading} tabIndex={-1}>
        {content.summary}
      </h1>
      <dl>
        {categories.map((category) => {
          const count = results.filter((result) => result === category).length;
          return (
            <div key={category}>
              <dt>{content.labels[category]}</dt>
              <dd>
                {count} ({percentage.format(count / results.length)})
              </dd>
            </div>
          );
        })}
      </dl>
      <div className={classes.actions}>
        <Link to={paths.home} className={links.link}>
          {NAVIGATION_CONTENT[language].home}
        </Link>
        <button type="button" className={links.primary} onClick={onRetry}>
          {content.retry}
        </button>
      </div>
      <details>
        <summary>{typeset(content.sources)}</summary>
        <ol>
          {QUESTIONS.map((question) => (
            <li key={question.id}>
              <p>{typeset(question.prompt[language])}</p>
              <strong>{typeset(question.answers[0][language])}</strong>
              <SourceLink source={question.source} />
            </li>
          ))}
        </ol>
      </details>
    </section>
  );
}
