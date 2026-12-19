import type { RefObject } from "react";
import type { ModalHandle } from "../components/useModal";

export function handleModalReference(
  setReferenceImage: (src: string) => void,
  modalReferenceRef: RefObject<ModalHandle>,
  imageSrc: string
) {
  setReferenceImage(imageSrc);
  modalReferenceRef.current?.openModal();
}
