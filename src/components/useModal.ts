import {
  useImperativeHandle,
  useState,
  type ForwardedRef,
  type MouseEvent,
} from "react";

export interface ModalHandle {
  openModal: () => void;
  closeModal: (event: MouseEvent<HTMLImageElement>) => void;
}

export function useModal(ref: ForwardedRef<ModalHandle>) {
  const [isOpen, setIsOpen] = useState(false);

  function closeModal(event: MouseEvent<HTMLImageElement>) {
    event.stopPropagation();
    setIsOpen(false);
  }

  useImperativeHandle(ref, () => ({
    openModal: () => setIsOpen(true),
    closeModal,
  }));

  return { isOpen, closeModal };
}
