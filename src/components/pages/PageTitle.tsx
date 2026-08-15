import React from "react";
import RedirectBtn from "../formComponent/btn/RedirectBtn";

interface propsInterface {
  icon: React.ReactNode;
  title: string;
  to?: string;
  btnIcon?: React.ReactNode;
  btnTitle?: string;
  isRetunBtn?: boolean;
}
const PageTitle = ({
  icon,
  title,
  to,
  btnIcon,
  btnTitle,
  isRetunBtn = false,
}: propsInterface) => {
  const btnBg = isRetunBtn
    ? "bg-gray-95 text-black-black hover:bg-primary-light hover:text-white"
    : "bg-primary-primary text-white hover:bg-primary-dark";

  return (
    <div className="flex justify-between items-center py-1.5">
      {/* title part  */}
      <div className="flex gap-1 items-center text-text-black-80">
        <span> {icon}</span>
        <span className="font-medium text-lg leading-6">{title}:</span>
      </div>
      {!!to && (
        <RedirectBtn to={to} icon={btnIcon} btnTitle={btnTitle} bg={btnBg} />
      )}
    </div>
  );
};

export default PageTitle;
