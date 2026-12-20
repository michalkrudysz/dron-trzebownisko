import { useState } from "react";
import { Link } from "react-router-dom";
import locations, {
  type MunicipalityLocation,
} from "../../data/municipalityOfTrzebownisko";
import EXPLORE_MUNICIPALITY_CONTENT from "../../data/exploreMunicipalityContent";
import Location from "../components/Location";
import VillageSearch from "../components/VillageSearch";
import links from "../components/NavLink.module.scss";
import { paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import classes from "./ExploreTheMunicipality.module.scss";

const allPhotos = locations.flatMap((location) => location.materials);
const options = [...locations].sort((a, b) => a.menuOrder - b.menuOrder);

export default function ExploreTheMunicipality() {
  const [selected, setSelected] = useState<MunicipalityLocation | null>(null);
  const { language } = useLanguage();
  const content = EXPLORE_MUNICIPALITY_CONTENT[language];
  const visibleLocations = selected ? [selected] : locations;

  return (
    <div className={classes.page}>
      <p className={classes.eyebrow}>{typeset(content.header)}</p>
      <h1 className={classes.title}>{typeset(content.subHeader)}</h1>
      <div className={classes.actions}>
        <div className={classes.action}>
          <h2>{typeset(content.quizTitle)}</h2>
          <p>{typeset(content.quizDescription)}</p>
          <Link to={paths.quiz} className={links.primary}>
            {typeset(content.quizButton)}
          </Link>
        </div>
        <div className={classes.action}>
          <h2 id="location-search">{typeset(content.findPlaceTitle)}</h2>
          <p>{typeset(content.findPlaceDescription)}</p>
          <VillageSearch
            className={classes.select}
            labelledBy="location-search"
            options={options}
            value={selected}
            onChange={setSelected}
          />
        </div>
      </div>

      {!selected && (
        <div className={classes.introduction}>
          <h2>{typeset(content.allLocalities)}</h2>
          <p>{typeset(content.locationDescription)}</p>
        </div>
      )}
      <ol className={classes.locations}>
        {visibleLocations.map((location) => (
          <li key={location.name}>
            <Location
              location={location}
              gallery={selected?.materials ?? allPhotos}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
