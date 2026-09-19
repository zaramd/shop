import { Field } from "formik";

interface PropsInterface {
  title: string;
  name: string;
  placeHolder: string;
  isRequired?: boolean;
  error?: string;
  titleCustomClass?: string;
  showLableInRow?: boolean;
}

const LabeledTextAreaInput = ({
  title,
  name,
  placeHolder,
  isRequired = false,
  error,
  titleCustomClass,
  showLableInRow = true,
}: PropsInterface) => {
  return (
    <div className="mb-0.5 w-full">
      <div className={`${showLableInRow ? "flex" : "grid"} gap-2.5`}>
        <div
          className={`bg-white border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit ${titleCustomClass}`}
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
            className={`w-full border border-surface-inside bg-white rounded-lg p-3.75 text-md font-medium leading-5.25 placeholder-gray-80 text-text-black hide-scrollbar outline-0  focus:ring-0 transition-all ${!!error && "!border-red"}`}
            placeholder={placeHolder}
          />
          <div className="min-h-6">
            <span className="text-red text-sm">{!!error && error}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabeledTextAreaInput;
