import React from "react";

interface PropsInterfase {
  children?: React.ReactNode;
  customClass?: string;
}
const MainCard = ({ customClass, children }: PropsInterfase) => {
  return (
    <div
      className={`flex items-center w-full bg-surface-inside rounded-lg p-3.75 ${!!customClass && customClass }`}
    >
      {children}
    </div>
  );
};

export default MainCard;
