import { useLayoutEffect, useRef, useState } from "react";
import type { Photo } from "../../data/photos";
import { usePhotoNavigation } from "../utils/usePhotoNavigation";
import { PhotoButton } from "./PhotoGrid";
import PhotoControls from "./PhotoControls";
import classes from "./PhotoCarousel.module.scss";

export default function PhotoCarousel({
  photos,
}: {
  photos: readonly Photo[];
}) {
  const { index, setIndex, move, onKeyDown, swipe } = usePhotoNavigation(
    photos.length
  );
  const carousel = useRef<HTMLDivElement>(null);
  const [previewWidth, setPreviewWidth] = useState(0);

  // Text zoom can switch the portfolio to one column without resizing the viewport.
  useLayoutEffect(() => {
    const element = carousel.current;
    if (!element) return;
    const measure = () => {
      const width = element.clientWidth;
      if (width) setPreviewWidth(width);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const photo = photos[index];
  if (!photo) return null;

  return (
    <div
      ref={carousel}
      className={classes.carousel}
      onKeyDown={onKeyDown}
      {...swipe}
    >
      <PhotoButton
        photo={photo}
        gallery={photos}
        onClose={setIndex}
        previewWidth={previewWidth}
      />
      <PhotoControls
        placement="carousel"
        index={index}
        count={photos.length}
        onMove={move}
      />
    </div>
  );
}
