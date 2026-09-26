import { UndoIcon } from "../../icons/UndoIcon";

const CancelBtn = ({ onAction }: { onAction?: () => void }) => {
  return (
    <button
      onClick={onAction}
      className="flex gap-1.25 items-center justify-center bg-gray-95 p-2.5 rounded-sm font-medium text-md leading-6 transition-all hover:bg-primary-light hover:text-white"
    >
      <span>cancel</span>
      <UndoIcon />
    </button>
  );
};

export default CancelBtn;
