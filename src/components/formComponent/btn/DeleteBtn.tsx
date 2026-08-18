import TrashIcon from "../../icons/TrashIcon";

const DeleteBtn = () => {
  return (
    <button className="flex justify-center items-center gap-1.25 p-2.5 text-red bg-gray-95 rounded-sm hover:bg-gray-80">
      <TrashIcon />
      <span className="font-medium text-sm leading-5.25">delete</span>
    </button>
  );
};

export default DeleteBtn;
