import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import NAVIGATION_CONTENT from "../../data/navigationContent";
import HOME_PAGE_CONTENT from "../../data/homePageContent";
import REFERENCES from "../../data/references";
import { paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import { usePageStatus } from "../utils/usePageStatus";
import { shuffle } from "../utils/shuffle";
import ReferenceBox from "../components/ReferenceBox";
import linkStyles from "../components/NavLink.module.scss";
import classes from "./HomePage.module.scss";

const currentYear = new Date().getFullYear();

export default function HomePage() {
  const { language } = useLanguage();
  const content = HOME_PAGE_CONTENT[language];
  const [description, closing] = content.description;
  const [references, setReferences] = useState(() => shuffle(REFERENCES));
  const [stopped, setStopped] = useState(false);
  const active = usePageStatus() === "ready";
  const cards = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (stopped || !active) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const interval = setInterval(() => {
      const list = cards.current;
      if (
        document.hidden ||
        reducedMotion.matches ||
        !list?.offsetWidth ||
        list.matches(":hover")
      )
        return;
      setReferences(shuffle(REFERENCES));
    }, 2500);
    return () => clearInterval(interval);
  }, [active, stopped]);

  return (
    <>
      <div className={classes.home}>
        <section className={classes.section}>
          <div>
            <h1 className={classes.title}>
              <span className={classes.greeting}>
                {typeset(content.greeting)}
              </span>{" "}
              {typeset(content.introduction)}
            </h1>
            <p className={classes.description}>
              {typeset(description)} <span>{typeset(closing)}</span>
            </p>
            <div className={classes.buttons}>
              <Link to={paths.portfolio} className={linkStyles.link}>
                {typeset(content.buttons.portfolio)}
              </Link>
              <Link to={paths.discover} className={linkStyles.primary}>
                {typeset(content.buttons.discover)}
              </Link>
            </div>
          </div>
          <div>
            <h2 className={classes.referencesTitle}>
              {typeset(NAVIGATION_CONTENT[language].references)}
            </h2>
            <ul
              ref={cards}
              className={classes.cards}
              onFocus={() => setStopped(true)}
              onPointerDown={() => setStopped(true)}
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
        ©&nbsp;2017–{currentYear} Michał&nbsp;Krudysz
      </footer>
    </>
  );
}
