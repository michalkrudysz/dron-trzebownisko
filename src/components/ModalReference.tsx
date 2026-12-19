import { forwardRef } from "react";
import { createPortal } from "react-dom";
import classes from "./ModalReference.module.scss";
import buttonClose from "../assets/close-reference.png";
import { getMountElement } from "../utils/getMountElement";
import { useModal, type ModalHandle } from "./useModal";

interface ModalReferenceProps {
  image: string | null;
}

const ModalReference = forwardRef<ModalHandle, ModalReferenceProps>(
  function ModalReference({ image }, ref) {
    const { isOpen, closeModal } = useModal(ref);
    if (!isOpen || image === null) {
      return null;
    }

    return createPortal(
      <>
        <img
          className={classes["button-close"]}
          src={buttonClose}
          alt="close"
          onClick={closeModal}
        />
        <div className={classes["modal-reference"]}>
          <div className={classes["modal-reference__content"]}>
            <img className={classes["reference"]} src={image} alt="reference" />
          </div>
        </div>
        <div className={classes["shadow"]}></div>
      </>,
      getMountElement("modal-reference")
    );
  }
);

export default ModalReference;
