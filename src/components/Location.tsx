import type { MunicipalityLocation } from "../../data/municipalityOfTrzebownisko";
import { useLanguage } from "../store/language/languageContext";
import PhotoGrid from "./PhotoGrid";
import classes from "./Location.module.scss";

export default function Location({
  location,
}: {
  location: MunicipalityLocation;
}) {
  const { language } = useLanguage();

  return (
    <section>
      <div className={classes.summary}>
        <h2>{location.name}</h2>
        <p>{location.description[language]}</p>
      </div>
      <h3 className={classes.materials}>
        {language === "PL" ? "Dostępne materiały" : "Available materials"}
      </h3>
      <PhotoGrid photos={location.materials} />
    </section>
  );
}
