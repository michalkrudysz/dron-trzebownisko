import { useRef, useState } from "react";
import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import { previewSources } from "../utils/previewSources";
import PhotoModal from "./PhotoModal";
import classes from "./PhotoGrid.module.scss";

type PhotoButtonProps = {
  photo: Photo;
  gallery: readonly Photo[];
  onClose?: (index: number) => void;
  eager?: boolean;
};

export function PhotoButton({
  photo,
  gallery,
  onClose,
  eager = false,
}: PhotoButtonProps) {
  const { language } = useLanguage();
  const image = useRef<HTMLImageElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <>
      <button
        type="button"
        className={classes.preview}
        aria-haspopup="dialog"
        onClick={() => setPreview(image.current?.currentSrc ?? "")}
      >
        <img
          ref={image}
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
      {preview !== null && (
        <PhotoModal
          photos={gallery}
          startIndex={gallery.indexOf(photo)}
          preview={preview}
          onDismiss={(index) => {
            setPreview(null);
            onClose?.(index);
          }}
        />
      )}
    </>
  );
}

export default function PhotoGrid({
  photos,
  gallery = photos,
}: {
  photos: readonly Photo[];
  gallery?: readonly Photo[];
}) {
  return (
    <ul className={classes.grid}>
      {photos.map((photo) => (
        <li key={photo.src}>
          <PhotoButton photo={photo} gallery={gallery} />
        </li>
      ))}
    </ul>
  );
}
