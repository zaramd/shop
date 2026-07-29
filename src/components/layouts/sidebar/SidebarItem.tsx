import { NavLink, useLocation } from "react-router";
import { useEffect, useState } from "react";
import type { navListInterface } from "../../../helper/Interfaces";
import SidebarChildrenItem from "./SidebarChildrenItem";

const SidebarItem = ({ navList }: { navList: navListInterface }) => {
  const location = useLocation();
  const [isActive, setIsActive] = useState<boolean>(
    location.pathname === navList.to,
  );
  const [isShowChildrenItem, setIsShowChildrenItem] = useState<boolean>(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsActive(location.pathname.startsWith(navList.to));
  }, [location.pathname]);

  const handleActive = () => {
    if (navList.hasChildren) {
      setIsShowChildrenItem((prevState) => !prevState);
    }
  };

  return (
    <NavLink to={navList.to} onClick={handleActive} className="grid">
      <div
        className={
          isActive
            ? `flex gap-1 justify-start items-center py-1 px-1.5 bg-white rounded-bl-lg rounded-tl-lg`
            : "flex gap-1 justify-start items-center py-1 px-1.5"
        }
      >
        <span className={isActive ? "text-primary-dark" : "text-white"}>
          {navList.icon}
        </span>
        <span
          className={
            isActive
              ? "font-semibold text-[16px] tracking-[0.5%] leading-10.75 text-primary-dark"
              : "font-medium text-[16px] tracking-[0.5%] leading-10.75 text-white"
          }
        >
          {navList.name}
        </span>
      </div>
      {navList.hasChildren && (
        // children part
        <div
          className={`grid ml-5 border-l border-white overflow-hidden transition-all ease-in-out duration-500  ${
            isShowChildrenItem ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            {navList.children?.map((child) => (
              <SidebarChildrenItem key={child.to} navList={child} />
            ))}
          </div>
        </div>
      )}
    </NavLink>
  );
};

export default SidebarItem;
