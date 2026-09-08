import TrashIcon from "../../icons/TrashIcon";

interface PropsInterface {
  handleOnClick: () => void;
}
const DeleteIconBtn = ({ handleOnClick }: PropsInterface) => {
  return (
    <button
      onClick={() => handleOnClick()}
      title="delete"
      className="text-red transotion-all hover:text-red-hover"
    >
      <TrashIcon />
    </button>
  );
};

export default DeleteIconBtn;
