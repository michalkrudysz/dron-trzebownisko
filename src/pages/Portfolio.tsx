import { introduction } from "../../data/portfolioContent";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import { portfolioPhotos } from "../../data/portfolioPhotos";
import PhotoCarousel from "../components/PhotoCarousel";
import FilmEditing from "../components/FilmEditing";
import FilmProductions from "../components/FilmProductions";
import PhotoGrid from "../components/PhotoGrid";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import classes from "./Portfolio.module.scss";

const skills = [
  { name: "Adobe Premiere Pro", percentage: 95, color: "#0455bf" },
  { name: "Adobe Photoshop", percentage: 70, color: "#1768ce" },
  { name: "Adobe Audition", percentage: 50, color: "#2475d8" },
  { name: "Adobe After Effects", percentage: 30, color: "#2b7fdc" },
];

export default function Portfolio() {
  const { language } = useLanguage();

  return (
    <div className={classes.page}>
      <section className={classes.introduction}>
        <PhotoCarousel photos={portfolioPhotos} />
        <div className={classes.profile}>
          <h1>Portfolio</h1>
          <p>{typeset(introduction[language])}</p>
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
      <FilmEditing />
      <FilmProductions />
      <section>
        <h2>{INTERFACE_CONTENT[language].featuredPhotos}</h2>
        <PhotoGrid photos={portfolioPhotos} />
      </section>
    </div>
  );
}
