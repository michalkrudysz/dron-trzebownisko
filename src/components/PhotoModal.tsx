import { createPortal } from "react-dom";
import { forwardRef } from "react";
import type { MunicipalityPhoto, PortfolioPhoto } from "../../data/photos";
import { getMountElement } from "../utils/getMountElement";
import { useModal, type ModalHandle } from "./useModal";
import { useLanguage } from "../store/language/languageContext";
import classes from "./PhotoModal.module.scss";
import buttonClose from "../assets/close-reference.png";

interface PhotoModalProps {
  imageData: MunicipalityPhoto | PortfolioPhoto | null;
}

const PhotoModal = forwardRef<ModalHandle, PhotoModalProps>(function PhotoModal(
  { imageData },
  ref
) {
  const { language } = useLanguage();
  const { isOpen, closeModal } = useModal(ref);

  if (!isOpen || !imageData) {
    return null;
  }

  const src = "img" in imageData ? imageData.img : imageData.imgUrl;
  const altPL = "alt" in imageData ? imageData.alt : imageData.altPL;
  const title = language === "PL" ? altPL : imageData.altEN;

  return createPortal(
    <>
      <img
        className={classes["button-close"]}
        onClick={closeModal}
        src={buttonClose}
        alt="close"
      />
      <div className={classes.modal}>
        <div className={classes["modal-content"]}>
          <div className={classes.photo}>
            <img src={src} alt={title} />
          </div>
          <div className={classes["photo-description"]}>
            <div className={classes["photo-description-title"]}>{title}</div>
            <div className={classes["photo-date"]}>
              {language === "PL"
                ? `Rok wykonania zdjęcia:`
                : `Year the photo was taken:`}{" "}
              {imageData.dateOfPhoto}
            </div>
            <div className={classes.curiosity}>
              {language === "PL" ? "Ciekawostka" : "Fun fact"}
            </div>
            <div className={classes["photo-description-text"]}>
              {language === "PL"
                ? imageData.curiosityPL
                : imageData.curiosityEN}
            </div>
            {imageData.sources &&
              imageData.sources.map((source, index) => (
                <div key={index} className={classes.source}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {language === "PL"
                      ? `Źródło: ${source.nameSource}`
                      : `Source: ${source.nameSource}`}
                  </a>
                </div>
              ))}
          </div>
        </div>
      </div>
      <div className={classes.shadow}></div>
    </>,
    getMountElement("photo")
  );
});

export default PhotoModal;
