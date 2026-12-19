import { useRef, useState } from "react";
import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import { previewImage, thumbnail } from "../utils/previewSources";
import PhotoModal from "./PhotoModal";
import classes from "./PhotoGrid.module.scss";

// Match the two-column layouts in Portfolio. Below 21rem in height,
// the landscape carousel also caps the image at 16rem to fit its controls.
const carouselSizes =
  "(min-width: 58rem) min(42.5vw, 36rem), " +
  "(max-height: 21rem) 16rem, " +
  "(min-width: 36rem) and (max-height: 30rem) min(43vw, 21.25rem), " +
  "min(90vw, 44rem)";

type PhotoButtonProps = {
  photo: Photo;
  gallery: readonly Photo[];
  onClose?: (index: number) => void;
  featured?: boolean;
};

export function PhotoButton({
  photo,
  gallery,
  onClose,
  featured = false,
}: PhotoButtonProps) {
  const { language } = useLanguage();
  const image = useRef<HTMLImageElement>(null);
  const [opened, setOpened] = useState<{
    startIndex: number;
    preview: string;
  } | null>(null);

  return (
    <>
      <button
        type="button"
        className={classes.preview}
        aria-haspopup="dialog"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          setOpened({
            startIndex: gallery.indexOf(photo),
            preview: image.current?.currentSrc ?? "",
          });
        }}
      >
        <img
          key={photo.src}
          ref={image}
          style={
            featured
              ? { backgroundImage: `url("${thumbnail(photo.src) ?? ""}")` }
              : undefined
          }
          alt={photo.alt[language]}
          decoding="async"
          {...previewImage(photo.src, featured ? carouselSizes : undefined)}
        />
      </button>
      {opened && (
        <PhotoModal
          photos={gallery}
          {...opened}
          onDismiss={(index) => {
            setOpened(null);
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
