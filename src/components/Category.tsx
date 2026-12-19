import type { Gallery } from "../../data/portfolioContent";
import type { ModalHandle } from "./useModal";
import classes from "./Category.module.scss";
import leftArrow from "../assets/left-arrow.png";
import rightArrow from "../assets/right-arrow.png";
import PhotoModal from "./PhotoModal";
import { useRef, useState } from "react";
import { useLanguage } from "../store/language/languageContext";

export default function Category({ materials }: { materials: Gallery }) {
  const { language } = useLanguage();
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const photosLength = materials.materials.length;
  const currentPhoto = materials.materials[currentPhotoIndex];

  const photoModal = useRef<ModalHandle>(null);
  if (!currentPhoto) return null;

  const clickButton = (whichButton: "left" | "right") => {
    if (whichButton === "left") {
      setCurrentPhotoIndex(
        (prevIndex) => (prevIndex - 1 + photosLength) % photosLength
      );
    } else if (whichButton === "right") {
      setCurrentPhotoIndex((prevIndex) => (prevIndex + 1) % photosLength);
    }
  };

  const openPhoto = () => {
    photoModal.current?.openModal();
  };

  return (
    <>
      <PhotoModal ref={photoModal} imageData={currentPhoto} />
      <div className={classes.category}>
        <img
          onClick={() => clickButton("left")}
          className={classes["left-arrow"]}
          src={leftArrow}
          alt="Button on the left"
        />
        <img
          onClick={() => clickButton("right")}
          className={classes["right-arrow"]}
          src={rightArrow}
          alt="Button on the right"
        />
        <div className={classes["category-item"]}>
          <img
            onClick={openPhoto}
            className={classes.item}
            src={currentPhoto.imgUrl}
            alt={language === "PL" ? currentPhoto.altPL : currentPhoto.altEN}
          />
        </div>
      </div>
    </>
  );
}
