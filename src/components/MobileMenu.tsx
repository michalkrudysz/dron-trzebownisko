import { NavLink } from "react-router-dom";
import classes from "./MobileMenu.module.scss";
import linkStyles from "./NavLink.module.scss";
import { useLanguage } from "../store/language/languageContext";
import NAVIGATION_CONTENT from "../../data/navigationContent";

interface MobileMenuProps {
  closeMenu: () => void;
}

export default function MobileMenu({ closeMenu }: MobileMenuProps) {
  const { language } = useLanguage();
  const content = NAVIGATION_CONTENT[language];
  const linkClass = linkStyles.link ?? "";

  return (
    <div className={classes["mobile-menu"]}>
      <NavLink to="/portfolio" className={linkClass} onClick={closeMenu}>
        {content.portfolio}
      </NavLink>
      <NavLink to="/references" className={linkClass} onClick={closeMenu}>
        {content.references}
      </NavLink>
      <NavLink
        to="/explore"
        className={`${linkClass} ${linkStyles.linkExplore}`}
        onClick={closeMenu}
      >
        {content.exploreTheMunicipality}
      </NavLink>
    </div>
  );
}
