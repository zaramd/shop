import ToggleSwitchInput from "../../../formComponent/input/ToggleSwitchInput";

const IsDefaultInput = () => {
  return (
    <div className="flex items-center justify-between p-5 rounded-lg bg-white w-full">
      <span className="font-medium text-md leading-4.5 text-text-black">
        Should the table for this feature be open by default?
      </span>
      <ToggleSwitchInput name="is_default" />
    </div>
  );
};

export default IsDefaultInput;
