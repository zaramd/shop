import { Field } from "formik";

interface PropsInterface {
  title: string;
  name: string;
  placeHolder: string;
  isRequired?: boolean;
  error?: string;
  titleCustomClass?: string;
  showLableInRow?: boolean;
  bg?: string;
}

const LabeledTextAreaInput = ({
  title,
  name,
  placeHolder,
  isRequired = false,
  error,
  titleCustomClass,
  showLableInRow = true,
  bg = "bg-white",
}: PropsInterface) => {
  return (
    <div className="mb-0.5 w-full">
      <div className={`${showLableInRow ? "flex" : "grid"} gap-2.5`}>
        <div
          className={`${bg} border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit ${titleCustomClass}`}
        >
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            {title}
            {isRequired && "*"}:
          </span>
        </div>
        <div className="w-full">
          <Field
            name={name}
            as="textarea"
            rows={8}
            className={`w-full border border-surface-inside ${bg} rounded-lg p-3.75 text-md font-medium leading-5.25 placeholder-gray-80 text-text-black hide-scrollbar outline-0  focus:ring-0 transition-all ${!!error && "!border-red"}`}
            placeholder={placeHolder}
          />
          <div className="min-h-6 text-left">
            <span className="text-red text-sm">{!!error && error}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabeledTextAreaInput;
