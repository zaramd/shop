import Settring2Icon from "../../icons/Settring2Icon";

interface PropsInterface {
  handleOnClick: () => void;
}

const SettingIconBtn = ({ handleOnClick }: PropsInterface) => {
  return (
    <button
      onClick={handleOnClick}
      className="text-primary-dark tarnsition-all hover:text-primary-light"
    >
      <Settring2Icon />
    </button>
  );
};

export default SettingIconBtn;
