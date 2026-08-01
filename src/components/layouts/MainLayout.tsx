import { Outlet } from "react-router";
import HeaderLayout from "./HeaderLayout";
import SidebareLayout from "./sidebar/SidebarLayout";

const MainLayout = () => {
  return (
    <section className="w-full bg-surface">
      <HeaderLayout />
      <div className="container flex">
        <SidebareLayout />
        <div className="bg-white w-full p-5 max-h-[calc(100vh-71px)] overflow-y-auto hide-scrollbar">
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default MainLayout;
