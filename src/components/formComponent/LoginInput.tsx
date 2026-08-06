import React from "react";
import type { InputPropsInterface } from "../../helper/Interfaces";

const LoginInput = ({ type, placeHolder }: InputPropsInterface) => {
  return (
    <div>
      <input
        type={type}
        className="w-full bg-surface-inside rounded-md p-2.5 text-md font-medium leading-6 placeholder-gray-80 text-text-black hide-scrollbar"
        placeholder={placeHolder}
      />
    </div>
  );
};

export default LoginInput;
