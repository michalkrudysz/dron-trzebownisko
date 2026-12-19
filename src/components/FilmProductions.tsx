import type { ProductionsSection } from "../../data/portfolioContent";
import classes from "./FilmProductions.module.scss";
import Film from "./Film";
import { useLanguage } from "../store/language/languageContext";

interface FilmProductionsProps {
  content: ProductionsSection;
}

export default function FilmProductions({ content }: FilmProductionsProps) {
  const { language } = useLanguage();

  const substance = content[language];

  return (
    <>
      <div className={classes.top}>
        <h1 className={classes.title}>{substance.title}</h1>
      </div>
      <div className={classes["film-productions"]}>
        {substance.materials.map((material, index) => (
          <Film key={index} material={material} isReversed={index % 2 !== 0} />
        ))}
      </div>
    </>
  );
}
