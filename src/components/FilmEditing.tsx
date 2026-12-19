import { editingClips, editingCopy } from "../../data/portfolioContent";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import { previewImage } from "../utils/previewSources";
import timeline from "../assets/portfolio/screenshot-from-the-premiere-pro-project.png";
import VideoPreview from "./VideoPreview";
import classes from "./FilmEditing.module.scss";

export default function FilmEditing() {
  const { language } = useLanguage();
  const content = editingCopy[language];

  return (
    <section>
      <h2>{typeset(content.title)}</h2>
      <div className={classes.editing}>
        <img
          className={classes.timeline}
          width="1919"
          height="1008"
          alt={
            language === "PL"
              ? "Oś czasu montażu w Adobe Premiere Pro"
              : "Editing timeline in Adobe Premiere Pro"
          }
          {...previewImage(timeline, "(min-width: 58rem) 44vw, 94vw")}
        />
        <div>
          <p>{typeset(content.description)}</p>
          <h3>{typeset(content.heading)}</h3>
          <ul>
            {content.steps.map((step) => (
              <li key={step}>{typeset(step)}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className={classes.note}>{typeset(content.info)}</p>
      <div className={classes.clips}>
        {editingClips.map((video) => (
          <VideoPreview key={video.src} video={video} />
        ))}
      </div>
    </section>
  );
}
