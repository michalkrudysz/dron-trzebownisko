import { paths } from "../paths";
import { useEffect, useRef, useState, useCallback } from "react";
import { useLanguage } from "../store/language/languageContext";
import HOME_PAGE_CONTENT from "../../data/homePageContent";
import REFERENCES from "../../data/references";
import classes from "./HomePage.module.scss";
import { Link } from "react-router-dom";
import ReferenceBox from "../components/ReferenceBox";
import type { ModalHandle } from "../components/useModal";
import ModalReference from "../components/ModalReference";
import linkStyles from "../components/NavLink.module.scss";
import { getRandomIndexes } from "../utils/getRandomIndexes";
import { handleModalReference } from "../utils/handleModalReference";

const referenceCount = 3;
const currentYear = new Date().getFullYear();

export default function HomePage() {
  const { language } = useLanguage();
  const [indexes, setIndexes] = useState(() =>
    getRandomIndexes(REFERENCES.length, referenceCount)
  );
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const modalReferenceRef = useRef<ModalHandle>(null);

  const refreshIndexes = useCallback(() => {
    setIndexes(getRandomIndexes(REFERENCES.length, referenceCount));
  }, []);

  useEffect(() => {
    const intervalId = setInterval(refreshIndexes, 2500);
    return () => clearInterval(intervalId);
  }, [refreshIndexes]);

  const content = HOME_PAGE_CONTENT[language];

  const handleReferenceClick = (imageSrc: string) => {
    handleModalReference(setReferenceImage, modalReferenceRef, imageSrc);
  };

  return (
    <>
      <div className={classes["home-page"]}>
        <section className={classes.section}>
          <div className={classes["left-container"]}>
            <h1 className={classes.h1}>
              <span className={classes["highlighted-text"]}>
                {content.greeting.split(" ")[0]}
              </span>{" "}
              {content.greeting.split(" ").slice(1).join(" ")}
            </h1>
            <p className={classes.h2}>{content.description}</p>
            <div className={classes["button-container"]}>
              <Link to={paths.portfolio} className={linkStyles.link}>
                {content.buttons.portfolio}
              </Link>
              <Link to={paths.discover} className={linkStyles.primary}>
                {content.buttons.discover}
              </Link>
            </div>
          </div>
          <div className={classes["right-container"]}>
            <ModalReference image={referenceImage} ref={modalReferenceRef} />
            {indexes.map((index, position) => {
              const reference = REFERENCES[index];
              if (!reference) return null;

              return (
                <div
                  key={reference.id}
                  onClick={() => handleReferenceClick(reference.referenceImage)}
                  className={position === 1 ? classes.second : undefined}
                >
                  <ReferenceBox {...reference} />
                </div>
              );
            })}
          </div>
        </section>
      </div>
      <footer
        className={classes.footer}
      >{`© 2017 - ${currentYear} Michał Krudysz`}</footer>
    </>
  );
}
