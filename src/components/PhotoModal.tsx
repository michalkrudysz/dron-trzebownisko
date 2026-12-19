import SourceLink from "./SourceLink";
import type { Photo } from "../../data/photos";
import { useLanguage } from "../store/language/languageContext";
import Dialog from "./Dialog";
import classes from "./PhotoModal.module.scss";

type PhotoModalProps = {
  photo: Photo;
  preview: string;
  onDismiss: () => void;
};

export default function PhotoModal({
  photo,
  preview,
  onDismiss,
}: PhotoModalProps) {
  const { language } = useLanguage();
  const title = photo.alt[language];
  const polish = language === "PL";

  return (
    <Dialog mount="photo" label={title} onDismiss={onDismiss}>
      <figure className={classes.photo} tabIndex={0} aria-label={title}>
        <img
          width="1920"
          height="1080"
          style={{ backgroundImage: preview ? `url("${preview}")` : undefined }}
          src={photo.src}
          alt={title}
          onError={({ currentTarget }) => {
            if (preview && currentTarget.src !== preview)
              currentTarget.src = preview;
          }}
        />
        <figcaption className={classes.caption}>
          <h2>{title}</h2>
          <p className={classes.date}>
            {polish
              ? "Rok z archiwalnego podpisu"
              : "Year in the original caption"}{" "}
            ·&nbsp;{photo.year}
          </p>
          <h3>{polish ? "Ciekawostka" : "Fun fact"}</h3>
          <p>{photo.info[language]}</p>
          {photo.sources?.map((source) => (
            <SourceLink key={source.url} source={source} />
          ))}
        </figcaption>
      </figure>
    </Dialog>
  );
}
