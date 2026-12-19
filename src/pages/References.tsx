import { useId, useRef, useState } from "react";
import REFERENCES from "../../data/references";
import REFERENCES_CONTENT from "../../data/referencesContent";
import ReferenceBox from "../components/ReferenceBox";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import { useRowTarget } from "../utils/useRowTarget";
import classes from "./References.module.scss";

export default function References() {
  const { language } = useLanguage();
  const content = REFERENCES_CONTENT[language];
  const [expanded, setExpanded] = useState(false);
  const story = useId();
  const list = useRef<HTMLUListElement>(null);
  const target = useRowTarget(list);

  return (
    <section className={classes.page}>
      <div className={classes.intro}>
        <h1>{typeset(content.title)}</h1>
        <div id={story} className={classes.story} data-expanded={expanded}>
          {content.story.map((paragraph) => (
            <p key={paragraph}>{typeset(paragraph)}</p>
          ))}
        </div>
        <button
          type="button"
          className={classes.more}
          aria-expanded={expanded}
          aria-controls={story}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? content.less : content.more}
        </button>
        <p className={classes.hint}>{typeset(content.instructions)}</p>
      </div>
      <ul ref={list} className={classes.references}>
        {REFERENCES.map((reference, index) => (
          <li key={reference.id}>
            <ReferenceBox
              reference={reference}
              placement="list"
              locked={index === target}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
