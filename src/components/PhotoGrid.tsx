import { useState } from "react";
import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import PhotoModal from "./PhotoModal";
import classes from "./PhotoGrid.module.scss";

type PhotoButtonProps = { photo: Photo; eager?: boolean };

export function PhotoButton({ photo, eager = false }: PhotoButtonProps) {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={classes.preview}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <img
          src={photo.src}
          alt={photo.alt[language]}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </button>
      {isOpen && (
        <PhotoModal photo={photo} onDismiss={() => setIsOpen(false)} />
      )}
    </>
  );
}

export default function PhotoGrid({ photos }: { photos: readonly Photo[] }) {
  return (
    <ul className={classes.grid}>
      {photos.map((photo) => (
        <li key={photo.src}>
          <PhotoButton photo={photo} />
        </li>
      ))}
    </ul>
  );
}
