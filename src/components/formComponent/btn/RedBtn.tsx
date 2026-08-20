import React from "react";
import SpinIcon from "../../icons/SpinIcon";

interface propsInterface {
  icon?: React.ReactNode;
  title: string;
  onclick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

const RedBtn = ({
  icon,
  title,
  onclick,
  disabled = false,
  isLoading,
}: propsInterface) => {
  return (
    <button
      disabled={disabled || isLoading}
      onClick={onclick}
      className="relative flex justify-center items-center gap-1.25 p-2.5 text-white rounded-sm bg-red transition-all hover:bg-red-hover disabled:cursor-not-allowed!"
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

export default RedBtn;
