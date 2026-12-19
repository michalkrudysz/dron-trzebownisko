import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Select, { type Props, type SelectInstance } from "react-select";
import locations, {
  type MunicipalityLocation,
} from "../../data/municipalityOfTrzebownisko";
import EXPLORE_MUNICIPALITY_CONTENT from "../../data/exploreMunicipalityContent";
import Location from "../components/Location";
import links from "../components/NavLink.module.scss";
import { paths } from "../paths";
import { useLanguage } from "../store/language/languageContext";
import { typeset } from "../utils/typography";
import classes from "./ExploreTheMunicipality.module.scss";

const allPhotos = locations.flatMap((location) => location.materials);
const options = [...locations].sort((a, b) => a.menuOrder - b.menuOrder);
const locationName = (location: MunicipalityLocation) => location.name;

const polishAnnouncements = {
  screenReaderStatus: ({ count }) => `Liczba wyników to ${count}.`,
  ariaLiveMessages: {
    guidance: ({ context, isInitialFocus }) => {
      if (context === "menu")
        return "Przeglądaj strzałkami. Enter zatwierdza wybór, Escape zamyka listę.";
      return isInitialFocus
        ? "Wpisz nazwę miejscowości lub otwórz listę strzałką w dół."
        : "";
    },
    onChange: ({ action, label, labels }) => {
      if (action === "clear") return "Wyczyszczono wybór miejscowości.";
      const selected = label || labels[0];
      return selected ? `Wybrana miejscowość to ${selected}.` : "";
    },
    // On Apple devices react-select announces the position itself in place
    // of aria-activedescendant.
    onFocus: ({ focused, label, options, isSelected, isAppleDevice }) =>
      isAppleDevice
        ? `${label}${isSelected ? ", zaznaczona" : ""}, ${options.indexOf(focused) + 1} z ${options.length}. `
        : "",
    onFilter: ({ resultsMessage }) => `${resultsMessage} `,
  },
} satisfies Pick<
  Props<MunicipalityLocation, false>,
  "ariaLiveMessages" | "screenReaderStatus"
>;

export default function ExploreTheMunicipality() {
  const [selected, setSelected] = useState<MunicipalityLocation | null>(null);
  const search = useRef<SelectInstance<MunicipalityLocation>>(null);
  const { language } = useLanguage();
  const content = EXPLORE_MUNICIPALITY_CONTENT[language];
  const visibleLocations = selected ? [selected] : locations;

  useEffect(() => {
    let width = window.innerWidth;
    function closeAfterResize() {
      if (width === window.innerWidth) return;
      width = window.innerWidth;
      search.current?.blur();
    }
    window.addEventListener("resize", closeAfterResize);
    return () => {
      window.removeEventListener("resize", closeAfterResize);
    };
  }, []);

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
          <Link className={classes.untimed} to={`${paths.quiz}?timer=off`}>
            {typeset(content.untimed)}
          </Link>
        </div>
        <div className={classes.action}>
          <h2 id="location-search">{typeset(content.findPlaceTitle)}</h2>
          <p>{typeset(content.findPlaceDescription)}</p>
          <Select<MunicipalityLocation>
            ref={search}
            aria-labelledby="location-search"
            {...(language === "PL" ? polishAnnouncements : {})}
            className={classes.select ?? ""}
            classNamePrefix="village"
            unstyled
            isClearable
            menuPlacement="auto"
            maxMenuHeight={260}
            options={options}
            getOptionLabel={locationName}
            getOptionValue={locationName}
            value={selected}
            onChange={setSelected}
            placeholder={content.allVillages}
            noOptionsMessage={() => content.noOptions}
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
