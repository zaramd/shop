import TrashIcon from "../../icons/TrashIcon";

interface PropsInterface {
  handleClick: () => void;
  isDisabled?: boolean;
}

const DeleteBtn = ({ handleClick, isDisabled = false }: PropsInterface) => {
  return (
    <button
      onClick={handleClick}
      disabled={isDisabled}
      className="flex justify-center items-center gap-1.25 p-2.5 text-red bg-gray-95 rounded-sm hover:bg-gray-80 disabled:cursor-not-allowed!"
    >
      <TrashIcon />
      <span className="font-medium text-sm leading-5.25">delete</span>
    </button>
  );
};

export default DeleteBtn;
