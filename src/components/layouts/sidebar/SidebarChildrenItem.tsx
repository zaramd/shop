import { useLocation } from "react-router";
import type { navListchildrenInterface } from "../../../helper/Interfaces";
import { useEffect, useState } from "react";

const SidebarChildrenItem = ({
  navList,
}: {
  navList: navListchildrenInterface;
}) => {

  const location = useLocation();
  const [isActive, setIsActive] = useState<boolean>(
    location.pathname === navList.to,
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsActive(location.pathname.startsWith(navList.to));
  }, [location.pathname]);

  return (
    <>
      {/*children item  */}
      <div
        className={`flex gap-1 justify-start items-center py-1 px-1.5 ml-2.5 ${isActive ? "bg-primary-light rounded-bl-lg rounded-tl-lg" : ""}`}
      >
        <span
          className={`text-[14px] tracking-[0.5%] leading-10.75 ${isActive ? "text-white font-bold " : "text-surface font-medium"}`}
        >
          {navList.name}
        </span>
      </div>
    </>
  );
};

export default SidebarChildrenItem;
