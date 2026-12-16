import type { ReactNode } from "react";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

export function Modal({ isOpen, onClose, children }: ModalProps) {
  return (
    <>
      {isOpen && (
        <div className="modal">
          {children}
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      )}
    </>
  );
}
