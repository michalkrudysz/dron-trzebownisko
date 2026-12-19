import { NavLink } from "react-router-dom";
import classes from "./MobileMenu.module.scss";
import linkStyles from "./NavLink.module.scss";
import { useLanguage } from "../store/language/languageContext";
import NAVIGATION_CONTENT from "../../data/navigationContent";

export default function MobileMenu() {
  const { language } = useLanguage();
  const content = NAVIGATION_CONTENT[language];
  const linkClass = linkStyles.link ?? "";

  return (
    <div className={classes["mobile-menu"]}>
      <NavLink to="/portfolio" className={linkClass} reloadDocument>
        {content.portfolio}
      </NavLink>
      <NavLink to="/references" className={linkClass} reloadDocument>
        {content.references}
      </NavLink>
      <NavLink
        to="/explore"
        className={`${linkClass} ${linkStyles.linkExplore}`}
        reloadDocument
      >
        {content.exploreTheMunicipality}
      </NavLink>
    </div>
  );
}
