import type { Source } from "../../data/source";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import classes from "./SourceLink.module.scss";

export default function SourceLink({ source }: { source: Source }) {
  const { language } = useLanguage();
  const label = typeset(source.label);
  // Give long domain names a natural break without changing the copied text.
  const split = /^\S{18,}\.\p{Ll}+$/u.test(label)
    ? label.search(/(?<=\p{Ll})\p{Lu}/u)
    : -1;
  return (
    <a
      className={classes.source}
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>
        {INTERFACE_CONTENT[language].source}&nbsp;·{" "}
        {split < 0 ? (
          label
        ) : (
          <>
            {label.slice(0, split)}
            <wbr />
            {label.slice(split)}
          </>
        )}
      </span>
    </a>
  );
}
