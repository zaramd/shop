import { Field, useFormikContext } from "formik";

interface PropsInterface {
  title: string;
  name: string;
  isRequired?: boolean;
  error?: string;
  data: {
    value: string;
    title: string;
  }[];
  titleCustomClass?: string;
}
const LabledRadioInput = ({
  title,
  name,
  isRequired = false,
  error,
  data,
  titleCustomClass,
}: PropsInterface) => {
  const { values } = useFormikContext<{ [key: string]: string }>();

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
        <div className="w-full flex gap-4 items-center">
          {data.map((d, index) => (
            <label
              key={index}
              className={`w-38.75 flex gap-1.5 items-center  px-2.5 py-3.75 rounded-lg bg-white text-text-black transition-all cursor-pointer ${values[name] == d.value && "bg-primary-dark! text-white!"}`}
            >
              <Field
                type="radio"
                name={name}
                value={d.value}
                className="appearance-none border-[1.5px] border-primary-primary rounded-full accent-primary-light w-4.5 h-4.5 checked:border-white
                 relative checked:before:content-[''] checked:before:absolute checked:before:top-1/2 checked:before:left-1/2 checked:before:-translate-x-1/2 checked:before:-translate-y-1/2 checked:before:w-3
                 checked:before:h-3 checked:before:bg-white checked:before:rounded-full"
              />
              <span className="font-medium text-md leading-6">{d.title}</span>
            </label>
          ))}
          <div className="min-h-6">
            <span className="text-red">{!!error && error}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabledRadioInput;
