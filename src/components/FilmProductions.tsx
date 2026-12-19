import { productions, productionTitle } from "../../data/portfolioContent";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import VideoPreview from "./VideoPreview";
import classes from "./FilmProductions.module.scss";

export default function FilmProductions() {
  const { language } = useLanguage();

  return (
    <section>
      <h2>{typeset(productionTitle[language])}</h2>
      {productions.map((video) => (
        <article className={classes.production} key={video.src}>
          <div>
            <h3>{typeset(video.title[language])}</h3>
            <p>{typeset(video.description[language])}</p>
            <p className={classes.year}>
              {language === "PL" ? "Rok produkcji" : "Year of production"}
              :&nbsp;
              {video.year}
            </p>
          </div>
          <VideoPreview video={video} />
        </article>
      ))}
    </section>
  );
}
