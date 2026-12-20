import type { Photo } from "../../data/photos";
import INTERFACE_CONTENT from "../../data/interfaceContent";
import type { MunicipalityLocation } from "../../data/municipalityOfTrzebownisko";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import SourceLink from "./SourceLink";
import PhotoGrid from "./PhotoGrid";
import classes from "./Location.module.scss";

export default function Location({
  location,
  gallery,
}: {
  location: MunicipalityLocation;
  gallery: readonly Photo[];
}) {
  const { language } = useLanguage();

  return (
    <section>
      <div className={classes.summary}>
        <h2>{typeset(location.name)}</h2>
        <div className={classes.description}>
          <p>{typeset(location.description[language])}</p>
          <SourceLink source={location.source} />
        </div>
      </div>
      <h3 className={classes.materials}>
        {INTERFACE_CONTENT[language].availableMaterials}
      </h3>
      <PhotoGrid photos={location.materials} gallery={gallery} />
    </section>
  );
}
