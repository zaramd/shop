import { NavLink, useLocation } from "react-router";
import type { navListchildrenInterface } from "../../../helper/Interfaces";

const SidebarChildrenItem = ({
  navList,
}: {
  navList: navListchildrenInterface;
}) => {
  const location = useLocation();
  const isActive = location.pathname.endsWith(navList.to);


  return (
    <>
      {/*children item  */}
      <NavLink
        to={navList.to}
        className={`flex gap-1 justify-start items-center py-1 px-1.5 ml-2.5 ${isActive ? "bg-primary-light rounded-bl-lg rounded-tl-lg" : ""}`}
      >
        <span
          className={`text-[14px] tracking-[0.5%] leading-10.75 ${isActive ? "text-white font-bold " : "text-surface font-medium"}`}
        >
          {navList.name}
        </span>
      </NavLink>
    </>
  );
};

export default SidebarChildrenItem;
