import AddSquareIcon from "../../../icons/AddSquareIcon";

interface PropsInterface {
  title: string;
  onAction: () => void;
  disabled?: boolean;
}

const AddAttributeBtn = ({
  title,
  onAction,
  disabled = false,
}: PropsInterface) => {
  return (
    <button
      type="button"
      className="flex items-center justify-center gap-5 bg-surface-inside rounded-md py-2.5 px-5 text-text-black transition-all disabled:cursor-not-allowed! hover:bg-surface-hover"
      onClick={onAction}
      disabled={disabled}
    >
      <AddSquareIcon />
      <span className="font-medium text-sm leading-5.25"> {title} </span>
    </button>
  );
};

export default AddAttributeBtn;
