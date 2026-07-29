import { Outlet } from "react-router";
import HeaderLayout from "./HeaderLayout";
import SidebareLayout from "./sidebar/SidebarLayout";

const MainLayout = () => {
  return (
    <section className="w-full min-h-screen bg-surface">
      <HeaderLayout />
      <div className="container flex">
        <SidebareLayout />
        <div className="bg-white w-full p-5">
        <Outlet />
        </div>
      </div>
    </section>
  );
};

export default MainLayout;
