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
  const photo = photos[index];
  if (!photo) return null;

  return (
    <div className={classes.carousel} onKeyDown={onKeyDown} {...swipe}>
      <PhotoButton photo={photo} gallery={photos} onClose={setIndex} featured />
      <PhotoControls
        placement="carousel"
        index={index}
        count={photos.length}
        onMove={move}
      />
    </div>
  );
}
