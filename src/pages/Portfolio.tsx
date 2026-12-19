import PORTFOLIO_CONTENT from "../../data/portfolioContent";
import PhotoCarousel from "../components/PhotoCarousel";
import FilmEditing from "../components/FilmEditing";
import FilmProductions from "../components/FilmProductions";
import PhotoGrid from "../components/PhotoGrid";
import { useLanguage } from "../store/language/languageContext";
import classes from "./Portfolio.module.scss";

const skills = [
  { name: "Adobe Premiere Pro", percentage: 95, color: "#0455bf" },
  { name: "Adobe Photoshop", percentage: 70, color: "#3084f2" },
  { name: "Adobe Audition", percentage: 50, color: "#5096f2" },
  { name: "Adobe After Effects", percentage: 30, color: "#7eb0f2" },
];

export default function Portfolio() {
  const { language } = useLanguage();
  const [intro, gallery, editing, productions] = PORTFOLIO_CONTENT;

  return (
    <div className={classes.page}>
      <section className={classes.introduction}>
        <PhotoCarousel photos={gallery.materials} />
        <div className={classes.profile}>
          <h1>Portfolio</h1>
          <p>{intro[language].content}</p>
          <ul className={classes.skills}>
            {skills.map(({ name, percentage, color }) => (
              <li key={name}>
                {name}
                <div
                  className={classes.meter}
                  role="meter"
                  aria-label={name}
                  aria-valuenow={percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <span
                    style={{ width: `${percentage}%`, backgroundColor: color }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FilmEditing content={editing} />
      <FilmProductions content={productions} />
      <section>
        <h2 className={classes.title}>
          {language === "PL" ? "Zdjęcia warte uwagi" : "Featured photos"}
        </h2>
        <PhotoGrid photos={gallery.materials} />
      </section>
    </div>
  );
}
