import ModalLayout from "../layouts/modal/ModalLayout";
import TrashIcon from "../icons/TrashIcon";
import SpinIcon from "../icons/SpinIcon";

interface PropsInterface {
  modalIsOpen: boolean;
  onCloseDeleteModal: () => void;
  title: string;
  onDelete: () => void;
  isLoading: boolean;
}

const DeleteConfirmModal = ({
  modalIsOpen,
  onCloseDeleteModal,
  title,
  onDelete,
  isLoading,
}: PropsInterface) => {
  return (
    <ModalLayout isOpen={modalIsOpen} onClose={onCloseDeleteModal} titel={null}>
      <div className="grid gap-5">
        <div className="grid gap-15 w-125 bg-white rounded-lg p-7 text-left">
          <div>
            Are you sure you want to delete
            <span className="font-semibold"> {title}</span>?
          </div>
          <div className="flex gap-5 items-center justify-end">
            <button
              onClick={onDelete}
              disabled={isLoading}
              className="flex items-center justify-center gap-1 bg-red text-white rounded-sm p-2.5 transition-all hover:bg-red-hover disabled:cursor-not-allowed! disabled:opacity-90"
            >
              <div className="relative flex items-center">
                {isLoading && (
                  <span className="absolute top-[50%] left-[50%] translate-[-50%] z-10">
                    <SpinIcon />
                  </span>
                )}
                <TrashIcon />
                <span>Delete</span>
              </div>
            </button>
            <button
              onClick={onCloseDeleteModal}
              className="w-21.75 flex justify-center items-center gap-1.25 p-2.5 text-text-black bg-gray-95 rounded-sm hover:bg-gray-80"
            >
              cancel
            </button>
          </div>
        </div>
      </div>
    </ModalLayout>
  );
};

export default DeleteConfirmModal;
