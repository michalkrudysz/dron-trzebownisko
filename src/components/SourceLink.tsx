import type { Source } from "../../data/source";
import { useLanguage } from "../store/language/languageContext";
import classes from "./SourceLink.module.scss";

export default function SourceLink({ source }: { source: Source }) {
  const { language } = useLanguage();
  return (
    <a
      className={classes.source}
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {language === "PL" ? "Źródło" : "Source"} · {source.label}
    </a>
  );
}
