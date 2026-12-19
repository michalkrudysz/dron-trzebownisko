import { useState } from "react";
import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import { previewSources } from "../utils/previewSources";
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
          loading={eager ? "eager" : "lazy"}
          sizes={
            eager
              ? "(min-width: 58rem) 50vw, 94vw"
              : "auto, (min-width: 48rem) 32vw, 46vw"
          }
          alt={photo.alt[language]}
          decoding="async"
          srcSet={previewSources(photo.src)}
          src={photo.src}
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
