import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link } from "react-router-dom";
import NAVIGATION_CONTENT from "../../data/navigationContent";
import HOME_PAGE_CONTENT from "../../data/homePageContent";
import REFERENCES, { type Reference } from "../../data/references";
import { paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import { usePageStatus } from "../utils/usePageStatus";
import ReferenceBox from "../components/ReferenceBox";
import linkStyles from "../components/NavLink.module.scss";
import classes from "./HomePage.module.scss";

// The last reference in the queue takes the first place, so every card steps
// down one place and all of them come round in turn.
function advance(queue: readonly Reference[]) {
  return [...queue.slice(-1), ...queue.slice(0, -1)];
}

const inView = 3;
// Every turning card shares one transition class; the arriving card adds its own.
const turning = classes.turning ?? "none";
const arriving = `${turning} ${classes.arriving ?? ""}`;

export default function HomePage() {
  const { language } = useLanguage();
  const content = HOME_PAGE_CONTENT[language];
  const [description, closing] = content.description;
  const [references, setReferences] = useState(REFERENCES);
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
      const step = () => setReferences(advance);
      if (!("startViewTransition" in document)) {
        step();
        return;
      }
      // The arriving and the leaving card travel half a step along the same
      // zigzag as the two cards that change places. Read both offsets before
      // writing, and write only when the layout has changed.
      const [first, second] = list.children;
      if (first instanceof HTMLElement && second instanceof HTMLElement) {
        const x = `${second.offsetLeft - first.offsetLeft}px`;
        const y = `${second.offsetTop - first.offsetTop}px`;
        const { style } = document.documentElement;
        if (style.getPropertyValue("--reference-step-x") !== x)
          style.setProperty("--reference-step-x", x);
        if (style.getPropertyValue("--reference-step-y") !== y)
          style.setProperty("--reference-step-y", y);
      }
      // The browser moves the named cards to their new places. A transition
      // can be skipped, for example when the window is resized.
      document
        .startViewTransition(() => flushSync(step))
        .ready.catch(() => undefined);
    }, 4000);
    return () => {
      clearInterval(interval);
      const { style } = document.documentElement;
      style.removeProperty("--reference-step-x");
      style.removeProperty("--reference-step-y");
    };
  }, [active, stopped]);

  return (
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
            {references.map((reference, place) => (
              <li
                key={reference.id}
                // The carousel turns four cards at a time: the three in view
                // and the next one, which waits under the first.
                style={
                  place < inView || place === references.length - 1
                    ? {
                        viewTransitionName: `reference-${reference.id}`,
                        viewTransitionClass: place === 0 ? arriving : turning,
                      }
                    : undefined
                }
              >
                <ReferenceBox reference={reference} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
