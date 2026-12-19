import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import Dialog from "./Dialog";
import classes from "./PhotoModal.module.scss";

type PhotoModalProps = {
  photo: Photo;
  onDismiss: () => void;
};

export default function PhotoModal({ photo, onDismiss }: PhotoModalProps) {
  const { language } = useLanguage();
  const title = photo.alt[language];
  const polish = language === "PL";

  return (
    <Dialog mount="photo" label={title} onDismiss={onDismiss}>
      <figure className={classes.photo} tabIndex={0} aria-label={title}>
        <img src={photo.src} alt={title} />
        <figcaption className={classes.caption}>
          <h2>{title}</h2>
          <p className={classes.date}>
            {polish ? "Rok wykonania zdjęcia" : "Year the photo was taken"}:{" "}
            {photo.year}
          </p>
          <h3>{polish ? "Ciekawostka" : "Fun fact"}</h3>
          <p>{photo.info[language]}</p>
          {photo.sources?.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {polish ? "Źródło" : "Source"}: {source.label}
            </a>
          ))}
        </figcaption>
      </figure>
    </Dialog>
  );
}
