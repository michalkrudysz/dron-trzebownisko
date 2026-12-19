import { useState } from "react";
import type { Photo } from "../../data/photos";
import leftArrow from "../assets/left-arrow.png";
import rightArrow from "../assets/right-arrow.png";
import { useLanguage } from "../store/language/languageContext";
import { PhotoButton } from "./PhotoGrid";
import classes from "./PhotoCarousel.module.scss";

export default function PhotoCarousel({
  photos,
}: {
  photos: readonly Photo[];
}) {
  const { language } = useLanguage();
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  if (!photo) return null;

  function move(step: -1 | 1) {
    setIndex((current) => (current + step + photos.length) % photos.length);
  }

  return (
    <div className={classes.carousel}>
      <PhotoButton photo={photo} eager />
      <div className={classes.controls}>
        <button
          type="button"
          aria-label={
            language === "PL" ? "Poprzednie zdjęcie" : "Previous photo"
          }
          onClick={() => move(-1)}
        >
          <img src={leftArrow} alt="Button on the left" />
        </button>
        <span aria-live="polite" aria-atomic="true">
          {index + 1} / {photos.length}
        </span>
        <button
          type="button"
          aria-label={language === "PL" ? "Następne zdjęcie" : "Next photo"}
          onClick={() => move(1)}
        >
          <img src={rightArrow} alt="Button on the right" />
        </button>
      </div>
    </div>
  );
}
