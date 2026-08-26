import { useState } from "react";
import CloseIcon from "../../icons/CloseIcon";
import { useFormikContext } from "formik";

interface PropsInterface {
  name: string;
  title: string;
  placeholder: string;
  isRequired?: boolean;
  error?: string;
  titleCustomClass?: string;
  defaultValue?: string[];
}
const LabeledMultiSelectInput = ({
  name,
  title,
  placeholder,
  isRequired = false,
  error,
  titleCustomClass,
  defaultValue = [],
}: PropsInterface) => {
  const { setFieldValue } = useFormikContext();
  const [item, setItem] = useState<string>("");
  const [items, setItems] = useState<string[]>(defaultValue);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!item) return;
    if (e.key === "Enter") {
      e.preventDefault();
      const updated = [...items, item];
      setItems(updated);
      setItem("");
      setFieldValue(name, updated);
    }
  };

  const deleteItem = (i: number) => {
    const updated = items.filter((p, index) => index !== i);
    setItems(updated);
    setFieldValue(name, updated);
  };

  return (
    <div className="mb-2.5">
      <div className="flex gap-2.5">
        <div
          className={`bg-white border-white text-primary-dark p-3.75 rounded-lg h-fit ${titleCustomClass}`}
        >
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            {title}
            {isRequired && "*"}:
          </span>
        </div>
        <div className="grid w-full">
          <div
            className={`bg-white border border-white flex items-center p-2.5 rounded-lg transition-all ${!!error && "border-red!"}`}
          >
            <input
              type="text"
              value={item}
              onChange={(e) => setItem(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="text-md font-medium leading-5.25 py-1.25 placeholder-gray-80 text-text-black"
            />
            <div className="flex gap-2.5">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-1.5 items-center bg-gray-90 rounded-sm px-2.5 py-1.25 text-text-black"
                >
                  <button type="button" onClick={() => deleteItem(index)}>
                    <CloseIcon />
                  </button>
                  <span className="font-medium text-sm leading-[140%]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="min-h-6">
            <span className="text-red">{!!error && error}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabeledMultiSelectInput;
