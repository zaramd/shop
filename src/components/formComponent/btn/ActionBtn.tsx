import React from "react";
import SpinIcon from "../../icons/SpinIcon";

interface propsInterface {
  isDark?: boolean;
  icon?: React.ReactNode;
  title: string;
  onclick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

const ActionBtn = ({
  isDark = true,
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
      className={`relative flex justify-center items-center gap-1.25 p-2.5 text-white rounded-sm disabled:cursor-not-allowed! ${isDark ? "bg-primary-primary hover:bg-primary-dark" : " bg-primary-light hover:bg-primary-primary"}`}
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

export default ActionBtn;
