import { Field } from "formik";

type InputType = "text" | "number" | "password" | "email";

export interface InputPropsInterface {
  name: string;
  type: InputType;
  placeHolder: string;
  error?: string;
}

const LoginInput = ({
  name,
  type,
  placeHolder,
  error,
}: InputPropsInterface) => {
  return (
    <div className="mb-2.5">
      <Field
        name={name}
        type={type}
        className={`w-full bg-surface-inside rounded-md p-2.5 text-md font-medium leading-6 placeholder-gray-80 text-text-black hide-scrollbar transition-all ${!!error && "border border-red"}`}
        placeholder={placeHolder}
      />
      <div className="min-h-6">
        <span className="text-red">{!!error && error}</span>
      </div>
    </div>
  );
};

export default LoginInput;
