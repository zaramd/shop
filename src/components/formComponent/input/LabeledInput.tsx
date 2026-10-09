import { Field } from "formik";

interface PropsInterface {
  title: string;
  name: string;
  placeHolder: string;
  isRequired?: boolean;
  error?: string;
  titleCustomClass?: string;
  bg?: string;
  type?: string;
}

export const LabeledInput = ({
  title,
  name,
  placeHolder,
  isRequired = false,
  error,
  titleCustomClass,
  bg = "bg-white",
  type = "text",
}: PropsInterface) => {
  return (
    <div className="mb-0.5">
      <div className="flex gap-2.5">
        <div
          className={`${bg} border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit text-left ${titleCustomClass}`}
        >
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            {title}
            {isRequired && "*"}:
          </span>
        </div>
        <div className="w-full">
          <Field
            name={name}
            type={type}
            className={`w-full border border-surface-inside rounded-lg p-3.75 text-md font-medium leading-5.25 placeholder-gray-80
               text-text-black hide-scrollbar transition-all ${bg} ${!!error && "!border-red"}`}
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
