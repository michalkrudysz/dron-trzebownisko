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

// Every turning card shares one transition class; the arriving card adds its own.
const turning = classes.turning ?? "none";
const arriving = `${turning} ${classes.arriving ?? ""}`;
const wrapping = classes.wrapping ?? "none";

// Names the cards that take part in a turn. Three cards in view turn with the
// next one, which waits under the first. Four cards turn in a circle.
function transitionStyle(
  id: number,
  place: number,
  count: number,
  inView: number,
  wrapped: boolean
) {
  const own = { viewTransitionName: `reference-${id}` };
  if (inView > 3) {
    if (place === (wrapped ? 0 : inView - 1))
      return {
        viewTransitionName: "reference-wrap",
        viewTransitionClass: wrapping,
      };
    return place < inView
      ? { ...own, viewTransitionClass: turning }
      : undefined;
  }
  return place < inView || place === count - 1
    ? { ...own, viewTransitionClass: place === 0 ? arriving : turning }
    : undefined;
}

export default function HomePage() {
  const { language } = useLanguage();
  const content = HOME_PAGE_CONTENT[language];
  const [description, closing] = content.description;
  const [references, setReferences] = useState(REFERENCES);
  const [stopped, setStopped] = useState(false);
  // The stylesheet decides how many cards a window shows: three, or four in
  // a tall two-column window. With four the carousel closes into a circle:
  // the last place and the first share one transition name around a turn,
  // so the card travels back to the top and gives way to the next reference.
  const [inView, setInView] = useState(3);
  const [wrapped, setWrapped] = useState(false);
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
      const shown =
        Number(getComputedStyle(list).getPropertyValue("--in-view")) || 3;
      const circle = shown > 3;
      const step = () => {
        setReferences(advance);
        setWrapped(circle);
      };
      flushSync(() => setInView(shown));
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
      const transition = document.startViewTransition(() => flushSync(step));
      transition.ready.catch(() => undefined);
      void transition.finished.then(() => setWrapped(false));
    }, 5000);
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
                style={transitionStyle(
                  reference.id,
                  place,
                  references.length,
                  inView,
                  wrapped
                )}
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
