import REFERENCES from "../../data/references";
import REFERENCES_CONTENT from "../../data/referencesContent";
import ReferenceBox from "../components/ReferenceBox";
import { useLanguage } from "../store/language/languageContext";
import classes from "./References.module.scss";

export default function References() {
  const { language } = useLanguage();
  const content = REFERENCES_CONTENT[language];

  return (
    <section className={classes.page}>
      <div className={classes.heading}>
        <h1>{content.title}</h1>
        <p>{content.instructions}</p>
      </div>
      <ul className={classes.references}>
        {REFERENCES.map((reference) => (
          <li key={reference.id}>
            <ReferenceBox reference={reference} />
          </li>
        ))}
      </ul>
      <p className={classes.story}>{content.story}</p>
    </section>
  );
}
