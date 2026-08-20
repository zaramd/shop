import React from "react";
import { Link } from "react-router";

interface PropsInterface {
  to: string;
  btnTitle?: string;
  icon?: React.ReactNode;
  bg?: string;
}

const RedirectBtn = ({
  to,
  btnTitle = "show",
  icon,
  bg = "text-white bg-primary-light hover:bg-primary-primary",
}: PropsInterface) => {
  return (
    <Link
      to={to}
      className={`flex gap-1 item-center justify-center  py-2.5 px-4 rounded-sm transition-all ${bg}`}
    >
      {icon}
      <span className="font-medium text-sm leading-5.25">{btnTitle}</span>
    </Link>
  );
};

export default RedirectBtn;
