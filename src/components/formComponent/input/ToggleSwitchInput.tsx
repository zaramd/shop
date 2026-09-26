import { useField, useFormikContext } from "formik";
import { useState } from "react";

interface PropsInterface {
  name: string;
}
const ToggleSwitchInput = ({ name }: PropsInterface) => {
  const [field] = useField(name);
  const defaultValue = field.value;
  const [isChecked, setIsChecked] = useState<boolean>(defaultValue);
  const { setFieldValue } = useFormikContext();

  const handleIsChecked = (isChecked: boolean) => {
    setIsChecked(isChecked);
    setFieldValue(name, isChecked);
  };
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <div className="relative">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={(e) => handleIsChecked(e.target.checked)}
          className="sr-only peer"
        />
        <div className="w-9.5 h-3.75 bg-gray-300 rounded-[18px] shadow-[inset_0px_0px_5px_0px_#00000080] peer-checked:bg-primary-dark transition-colors" />
        <div className="absolute top-0 left-0 w-3.75 h-3.75 bg-[#E4E4FF] rounded-full shadow-[1px_0px_2px_0px_#00000057] transition-transform peer-checked:translate-x-7" />
      </div>
    </label>
  );
};

export default ToggleSwitchInput;
