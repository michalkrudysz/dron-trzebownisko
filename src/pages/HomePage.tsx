import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import NAVIGATION_CONTENT from "../../data/navigationContent";
import HOME_PAGE_CONTENT from "../../data/homePageContent";
import REFERENCES from "../../data/references";
import { paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import { shuffle } from "../utils/shuffle";
import ReferenceBox from "../components/ReferenceBox";
import linkStyles from "../components/NavLink.module.scss";
import classes from "./HomePage.module.scss";

const currentYear = new Date().getFullYear();

function featuredReferences() {
  return shuffle(REFERENCES).slice(0, 3);
}

export default function HomePage() {
  const { language } = useLanguage();
  const content = HOME_PAGE_CONTENT[language];
  const [references, setReferences] = useState(featuredReferences);
  const [rotating, setRotating] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (!rotating) return;
    const interval = setInterval(() => {
      setReferences(featuredReferences());
    }, 10000);
    return () => {
      clearInterval(interval);
    };
  }, [rotating]);

  const rotationLabel = rotating
    ? content.buttons.pause
    : content.buttons.resume;

  return (
    <>
      <div className={classes.home}>
        <section className={classes.section}>
          <div>
            <h1 className={classes.title}>
              <span className={classes.greeting}>{content.greeting}</span>{" "}
              {content.introduction}
            </h1>
            <p className={classes.description}>{content.description}</p>
            <div className={classes.buttons}>
              <Link to={paths.portfolio} className={linkStyles.link}>
                {content.buttons.portfolio}
              </Link>
              <Link to={paths.discover} className={linkStyles.primary}>
                {content.buttons.discover}
              </Link>
            </div>
          </div>
          <div className={classes.showcase}>
            <div className={classes.controls}>
              <h2>{NAVIGATION_CONTENT[language].references}</h2>
              <button
                type="button"
                className={classes.rotation}
                onClick={() => setRotating((active) => !active)}
                aria-label={rotationLabel}
                title={rotationLabel}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden="true"
                  fill="currentColor"
                >
                  <path
                    d={
                      rotating ? "M3 2h3v12H3zm7 0h3v12h-3z" : "M3 1l11 7-11 7z"
                    }
                  />
                </svg>
                <span>
                  {rotating
                    ? content.buttons.pauseText
                    : content.buttons.resumeText}
                </span>
              </button>
            </div>
            <ul
              className={classes.cards}
              onFocus={() => setRotating(false)}
              onPointerDown={() => setRotating(false)}
            >
              {references.map((reference) => (
                <li key={reference.id}>
                  <ReferenceBox reference={reference} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
      <footer className={classes.footer}>
        © 2017 - {currentYear} Michał Krudysz
      </footer>
    </>
  );
}
