import { NavLink, useLocation } from "react-router";
import { useEffect, useState } from "react";
import type { navListInterface } from "../../../helper/Interfaces";
import SidebarChildrenItem from "./SidebarChildrenItem";

const SidebarItem = ({ navList }: { navList: navListInterface }) => {
  const { pathname } = useLocation();
  const [isManuallyOpen, setIsManuallyOpen] = useState<boolean>(
    pathname.startsWith(navList.to),
  );
  const isActive = pathname.startsWith(navList.to);

  useEffect(() => {
    if (!isActive) {
      setIsManuallyOpen(false);
    }
  }, [isActive]);

  const handleActive = () => {
    if (navList.hasChildren) {
      setIsManuallyOpen((prevState) => !prevState);
    }
  };

  return (
    <div className="grid">
      {navList.hasChildren ? (
        <>
          <div
            onClick={handleActive}
            className={
              isActive
                ? `flex gap-1 justify-start items-center py-1 px-1.5 bg-white rounded-bl-lg rounded-tl-lg cursor-pointer`
                : "flex gap-1 justify-start items-center py-1 px-1.5 cursor-pointer"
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
          {/* // children part */}
          <div
            className={`grid ml-5 border-l border-white overflow-hidden transition-all ease-in-out duration-500  ${
              isManuallyOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              {navList.children?.map((child) => (
                <SidebarChildrenItem key={child.name} navList={child} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <NavLink
          to={navList.to}
          onClick={handleActive}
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
        </NavLink>
      )}
    </div>
  );
};

export default SidebarItem;
