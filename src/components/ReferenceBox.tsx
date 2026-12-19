import type { Reference } from "../../data/references";
import classes from "./ReferenceBox.module.scss";
import { useLanguage } from "../store/language/languageContext";

type ReferenceBoxProps = Omit<Reference, "id" | "referenceImage">;

export default function ReferenceBox({
  logo,
  companyName,
  descriptionPL,
  descriptionEN,
}: ReferenceBoxProps) {
  const { language } = useLanguage();

  return (
    <div className={classes["reference-box"]}>
      <div className={classes.avatar}>
        <img src={logo} alt={companyName} />
      </div>
      <div className={classes["reference-content"]}>
        <div className={classes["reference-header"]}>{companyName}</div>
        <div className={classes["reference-text"]}>
          {language === "PL" ? descriptionPL : descriptionEN}
        </div>
      </div>
    </div>
  );
}
