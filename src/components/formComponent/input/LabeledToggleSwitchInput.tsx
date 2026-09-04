import { useFormikContext } from "formik";
import { useState } from "react";

interface PropsInterface {
  name: string;
  title: string;
  isRequired?: boolean;
  error?: string;
  titleCustomClass?: string;
  value: {
    checked: string | number;
    unchecked: string | number;
  };
  defaultValue?: boolean;
}

const LabeledToggleSwitchInput = ({
  name,
  title,
  isRequired = false,
  error,
  titleCustomClass,
  value,
  defaultValue = false,
}: PropsInterface) => {
  const [isChecked, setIsChecked] = useState<boolean>(defaultValue);
  const { setFieldValue } = useFormikContext();

  const handleIsChecked = (isChecked: boolean) => {
    setIsChecked(isChecked);
    setFieldValue(name, isChecked ? value.checked : value.unchecked);
  };

  return (
    <div className="mb-2.5 w-full">
      <div className="flex gap-2.5">
        <div
          className={`bg-white border-white text-primary-dark p-3.75 rounded-lg h-fit ${titleCustomClass}`}
        >
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            {title}
            {isRequired && "*"}:
          </span>
        </div>
        <div className="w-full bg-white border-white flex items-center  p-3.75 rounded-lg ">
          <label className="flex items-center gap-2 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={(e) => handleIsChecked(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-primary-light transition-colors" />
              <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5" />
            </div>
            <span
              className={`font-medium text-md leading-6 ${!isChecked && "text-gray-60"}`}
            >
              {title}
            </span>
          </label>
        </div>
      </div>
      <div className="min-h-6">
        <span className="text-red">{!!error && error}</span>
      </div>
    </div>
  );
};

export default LabeledToggleSwitchInput;
