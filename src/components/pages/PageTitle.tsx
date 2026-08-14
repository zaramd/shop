import React from "react";
import RedirectBtn from "../formComponent/btn/RedirectBtn";

interface propsInterface {
  icon: React.ReactNode;
  title: string;
  to?: string;
  btnIcon?: React.ReactNode;
  btnTitle?: string;
}
const PageTitle = ({ icon, title, to, btnIcon, btnTitle }: propsInterface) => {
  return (
    <div className="flex justify-between items-center py-1.5">
      {/* title part  */}
      <div className="flex gap-1 items-center text-text-black-80">
        <span> {icon}</span>
        <span className="font-medium text-lg leading-6">{title}:</span>
      </div>
      {!!to && (
        <RedirectBtn
          to={to}
          icon={btnIcon}
          btnTitle={btnTitle}
          bg="bg-primary-primary hover:bg-primary-dark"
        />
      )}
    </div>
  );
};

export default PageTitle;
