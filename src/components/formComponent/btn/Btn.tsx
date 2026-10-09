import type { ReactNode } from "react";
import SpinIcon from "../../icons/SpinIcon";

const Btn = ({
  title,
  isLoading = false,
  icon,
  customClass = "",
}: {
  title: string;
  isLoading?: boolean;
  icon?: ReactNode;
  customClass?: string;
}) => {
  return (
    <button
      type="submit"
      className={`rounded-sm p-2.5 bg-primary-primary text-white transition-all
       hover:bg-primary-dark disabled:bg-primary-light 
      disabled:cursor-not-allowed flex justify-center items-center gap-2.5 ${customClass}`}
      disabled={isLoading}
    >
      {isLoading && <SpinIcon />}
      <span className="font-medium text-md leading-6 ">{title}</span>
      {!!icon && icon}
    </button>
  );
};

export default Btn;
