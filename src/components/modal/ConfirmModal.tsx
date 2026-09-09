import type { ReactNode } from "react";
import SpinIcon from "../icons/SpinIcon";
import ModalLayout from "../layouts/modal/ModalLayout";

interface PropsInterface {
  modalIsOpen: boolean;
  onCloseModal: () => void;
  title: string;
  onAction: () => void;
  isLoading: boolean;
  actionBtnIcon?: ReactNode;
  actionBtnTitle: string;
  actionBtnBg?: string;
}
const ConfirmModal = ({
  modalIsOpen,
  onCloseModal,
  title,
  onAction,
  isLoading,
  actionBtnIcon,
  actionBtnTitle,
  actionBtnBg = "text-white bg-primary-light hover:bg-primary-primary",
}: PropsInterface) => {
  return (
    <ModalLayout isOpen={modalIsOpen} onClose={onCloseModal} title={null}>
      <div className="grid gap-5">
        <div className="grid gap-15 w-125 bg-white rounded-lg p-7 text-left">
          <div>
            <span className="font-medium"> {title}</span>?
          </div>
          <div className="flex gap-5 items-center justify-end">
            <button
              onClick={onCloseModal}
              className="w-21.75 flex justify-center items-center gap-1.25 p-2.5 text-text-black bg-gray-95 rounded-sm hover:bg-gray-80"
            >
              cancel
            </button>
            <button
              onClick={onAction}
              disabled={isLoading}
              className={`flex items-center justify-center gap-1 rounded-sm p-2.5 transition-all disabled:cursor-not-allowed! disabled:opacity-90 ${actionBtnBg}`}
            >
              <div className="relative flex gap-0.5 items-center justify-center">
                {isLoading && (
                  <span className="absolute top-[50%] left-[50%] translate-[-50%] z-10">
                    <SpinIcon />
                  </span>
                )}
                {actionBtnIcon}
                <span>{actionBtnTitle}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </ModalLayout>
  );
};

export default ConfirmModal;
