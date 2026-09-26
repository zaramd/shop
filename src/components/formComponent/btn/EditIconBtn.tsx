import { EditIcon } from "../../icons/EditIcon";

interface PropsInterface {
  handleOnClick: () => void;
}

const EditIconBtn = ({ handleOnClick }: PropsInterface) => {
  return (
    <button
      onClick={handleOnClick}
      title="edit"
      className="text-primary-dark tarnsition-all hover:text-primary-light"
    >
      <EditIcon />
    </button>
  );
};

export default EditIconBtn;
