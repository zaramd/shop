import React from "react";

interface propsInterface {
  isDark: boolean;
  icon?: React.ReactNode;
  title: string;
  onclick?: () => void;
}

const ActionBtn = ({ isDark = true, icon, title, onclick }: propsInterface) => {
  return (
    <button
      onClick={onclick}
      className={`flex justify-center items-center gap-1.25 p-2.5 text-white rounded-sm ${isDark ? "bg-primary-primary hover:bg-primary-dark" : " bg-primary-light hover:bg-primary-primary"}`}
    >
      {!!icon && icon}
      <span className="font-medium text-sm leading-5.25 whitespace-nowrap">
        {title}
      </span>
    </button>
  );
};

export default ActionBtn;
