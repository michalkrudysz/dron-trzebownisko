import type { MunicipalityLocation } from "../../data/municipalityOfTrzebownisko";
import type { MunicipalityPhoto } from "../../data/photos";
import type { ModalHandle } from "./useModal";
import classes from "./Location.module.scss";
import PhotoModal from "./PhotoModal";
import { useLanguage } from "../store/language/languageContext";
import { useRef, useState } from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

interface LocationProps {
  location: MunicipalityLocation;
}

export default function Location({ location }: LocationProps) {
  const { language } = useLanguage();
  const photoModal = useRef<ModalHandle>(null);

  const [selectedPhoto, setSelectedPhoto] = useState<MunicipalityPhoto | null>(
    null
  );

  const openPhoto = (material: MunicipalityPhoto) => {
    setSelectedPhoto(material);
    photoModal.current?.openModal();
  };
  return (
    <>
      <PhotoModal ref={photoModal} imageData={selectedPhoto} />
      <div className={classes.container}>
        <div className={classes.top}>
          <div className={classes.left}>
            <div className={classes.title}>{location.name}</div>
          </div>
          <div className={classes.right}>
            <div className={classes.description}>
              {language === "PL"
                ? location.descriptionPL
                : location.descriptionEN}
            </div>
          </div>
        </div>
        <div className={classes.bottom}>
          <div className={classes.header}>
            {language === "PL" ? "Dostępne materiały" : "Available materials"}
          </div>
          <div className={classes.materials}>
            <ul>
              {location.Materials.map((material, index) => (
                <li onClick={() => openPhoto(material)} key={index}>
                  <LazyLoadImage
                    src={material.img}
                    alt={language === "PL" ? material.alt : material.altEN}
                    effect="blur"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
