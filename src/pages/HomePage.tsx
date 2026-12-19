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

export default function HomePage() {
  const { language } = useLanguage();
  const content = HOME_PAGE_CONTENT[language];
  const [description, closing] = content.description;
  const [references, setReferences] = useState(REFERENCES);
  // The stylesheet decides how many cards a window shows: three, or four in
  // a tall two-column window. With four the carousel closes into a circle:
  // the last place before a turn and the first place after it share one
  // transition name, so the card travels back to the top and gives way to
  // the next reference.
  const [inView, setInView] = useState(3);
  const [wrapped, setWrapped] = useState(false);
  const circle = inView > 3;
  const active = usePageStatus() === "ready";
  const cards = useRef<HTMLUListElement>(null);
  // Whether the cards were last used with the keyboard. A browser may also
  // mark focus as visible when it returns from a reference closed by pointer.
  const keyboard = useRef(false);

  useEffect(() => {
    if (!active) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover)");
    const interval = setInterval(() => {
      const list = cards.current;
      // An open reference covers the cards. They keep changing places behind
      // it, without the moving pictures that would be drawn over it.
      const covered = document.querySelector(":modal") !== null;
      if (
        document.hidden ||
        reducedMotion.matches ||
        !list?.offsetWidth ||
        // A pointer over the cards or keyboard focus on one holds the turn.
        (!covered &&
          ((pointer.matches && list.matches(":hover")) ||
            (keyboard.current && list.contains(document.activeElement))))
      )
        return;
      if (!("startViewTransition" in document) || covered) {
        setReferences(advance);
        return;
      }
      // Name the cards for the picture before the turn.
      const shown = Number(
        getComputedStyle(list).getPropertyValue("--in-view")
      );
      flushSync(() => {
        setInView(shown);
        setWrapped(false);
      });
      const step = () => {
        setReferences(advance);
        setWrapped(shown > 3);
      };
      // The arriving and the leaving card travel half a step along the same
      // zigzag as the two cards that change places. Read both offsets before
      // writing, and write only when the layout has changed. A circle has no
      // arriving or leaving card.
      const [first, second] = list.children;
      if (
        shown <= 3 &&
        first instanceof HTMLElement &&
        second instanceof HTMLElement
      ) {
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
    }, 5000);
    return () => {
      clearInterval(interval);
      const { style } = document.documentElement;
      style.removeProperty("--reference-step-x");
      style.removeProperty("--reference-step-y");
    };
  }, [active]);

  // Names the cards that take part in a turn. Three cards in view turn with
  // the next one, which waits under the first.
  const turnStyle = (id: number, place: number) => {
    if (circle && place === (wrapped ? 0 : inView - 1))
      return { viewTransitionName: "reference-wrap" };
    const own = { viewTransitionName: `reference-${id}` };
    if (place < inView)
      return {
        ...own,
        viewTransitionClass: !circle && place === 0 ? arriving : turning,
      };
    return !circle && place === references.length - 1
      ? { ...own, viewTransitionClass: turning }
      : undefined;
  };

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
            onKeyUp={() => (keyboard.current = true)}
            onPointerDown={() => (keyboard.current = false)}
          >
            {references.map((reference, place) => (
              <li key={reference.id} style={turnStyle(reference.id, place)}>
                <ReferenceBox reference={reference} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
