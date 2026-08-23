import { NavLink, useLocation } from "react-router";
import type { navListchildrenInterface } from "../../../services/interface/Interfaces";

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
        className={`flex gap-1 justify-start items-center py-1 px-1.5 ml-2.5 rounded-l-lg transition-all hover:bg-primary-light hover:text-white ${isActive ? "bg-primary-light text-white" : "text-surface"}`}
      >
        <span
          className={`text-[14px] tracking-[0.5%] leading-10.75 ${isActive ? " font-bold" : "font-medium"}`}
        >
          {navList.name}
        </span>
      </NavLink>
    </>
  );
};

export default SidebarChildrenItem;
