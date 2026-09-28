import type { FileInterface } from "../../../../services/interface/Interfaces";
import ModalLayout from "../../../modal/ModalLayout";

interface PropsInterface {
  modalIsOpen: boolean;
  onCloseModal: () => void;
  media: FileInterface | null;
}

const ShowColorImageModal = ({
  modalIsOpen,
  onCloseModal,
  media,
}: PropsInterface) => {
  return (
    <ModalLayout isOpen={modalIsOpen} onClose={onCloseModal} title={null}>
      <div className="grid gap-5">
        <img src={media?.file} />
        <span className="font-normal text-md leading-4.5 text-text-black">
          {media?.name}
        </span>
      </div>
    </ModalLayout>
  );
};

export default ShowColorImageModal;
