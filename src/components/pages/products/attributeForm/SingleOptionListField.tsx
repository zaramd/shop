import type { AttributeOptionsInterface } from "../../../../services/interface/AttributeInterface";
import { useField } from "formik";

interface PropsInterface {
  options: AttributeOptionsInterface[];
  name: string;
}
const SingleOptionListField = ({ options, name }: PropsInterface) => {
  const [field, , helpers] = useField(name);

  return (
    <div className="flex flex-col gap-5 items-start w-full max-h-87.5">
      {options.map((option) => {
        const isSelected = field.value === option.name_en;

        return (
          <button
            type="button"
            key={option.id}
            onClick={() => helpers.setValue(option.name_en)}
            className={`w-full py-2.5 px-3.75 rounded-lg transition-all hover:bg-gray-95 ${isSelected ? "bg-primary-light text-white hover:bg-primary-primary" : "bg-white text-text-black"}`}
          >
            <span className="font-normal text-sm leading-5.25">
              {option.name_en}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default SingleOptionListField;
