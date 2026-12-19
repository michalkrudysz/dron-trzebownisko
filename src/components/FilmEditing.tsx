import { editingClips, editingCopy } from "../../data/portfolioContent";
import { useLanguage } from "../store/language/languageContext";
import { previewSources } from "../utils/previewSources";
import timeline from "../assets/portfolio/screenshot-from-the-premiere-pro-project.png";
import VideoPreview from "./VideoPreview";
import classes from "./FilmEditing.module.scss";

export default function FilmEditing() {
  const { language } = useLanguage();
  const content = editingCopy[language];

  return (
    <section>
      <h2>{content.title}</h2>
      <div className={classes.editing}>
        <img
          loading="lazy"
          className={classes.timeline}
          sizes="auto, (min-width: 58rem) 44vw, 94vw"
          width="1919"
          height="1008"
          alt={
            language === "PL"
              ? "Oś czasu montażu w Adobe Premiere Pro"
              : "Editing timeline in Adobe Premiere Pro"
          }
          srcSet={previewSources(timeline)}
          src={timeline}
        />
        <div>
          <p>{content.description}</p>
          <h3>{content.heading}</h3>
          <ul>
            {content.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className={classes.note}>{content.info}</p>
      <div className={classes.clips}>
        {editingClips.map((video) => (
          <VideoPreview key={video.src} video={video} />
        ))}
      </div>
    </section>
  );
}
