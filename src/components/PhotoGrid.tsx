import { useRef, useState } from "react";
import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import { focusTrigger } from "../utils/focusTrigger";
import { previewImage, thumbnail } from "../utils/previewSources";
import PhotoModal from "./PhotoModal";
import classes from "./PhotoGrid.module.scss";

type PhotoButtonProps = {
  photo: Photo;
  gallery: readonly Photo[];
  onClose?: (index: number) => void;
  previewWidth?: number;
  lazy?: boolean;
};

export function PhotoButton({
  photo,
  gallery,
  onClose,
  previewWidth,
  lazy = false,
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
          focusTrigger(event);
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
            previewWidth
              ? { backgroundImage: `url("${thumbnail(photo.src) ?? ""}")` }
              : undefined
          }
          alt={photo.alt[language]}
          decoding="async"
          loading={lazy ? "lazy" : undefined}
          {...previewImage(
            photo.src,
            previewWidth ? `${previewWidth}px` : undefined
          )}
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
          <PhotoButton photo={photo} gallery={gallery} lazy />
        </li>
      ))}
    </ul>
  );
}
