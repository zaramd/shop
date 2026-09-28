import React from "react";
import SpinIcon from "../../icons/SpinIcon";

interface propsInterface {
  icon?: React.ReactNode;
  title: string;
  onclick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

const GrayActionBtn = ({
  icon,
  title,
  onclick,
  disabled = false,
  isLoading,
}: propsInterface) => {
  return (
    <button
      type="button"
      disabled={disabled || isLoading}
      onClick={onclick}
      className="relative flex justify-center items-center gap-1.25 p-2.5 text-text-black rounded-sm disabled:cursor-not-allowed! bg-gray-95 transition-all hover:bg-primary-light hover:text-white"
    >
      {isLoading && (
        <span className="absolute left-[50%] top-[50%] translate-[-50%]">
          <SpinIcon />
        </span>
      )}
      {!!icon && icon}
      <span className="font-medium text-sm leading-5.25 whitespace-nowrap">
        {title}
      </span>
    </button>
  );
};

export default GrayActionBtn;
