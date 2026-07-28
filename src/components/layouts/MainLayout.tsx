import { Outlet } from "react-router";
import HeaderLayout from "./HeaderLayout";

const MainLayout = () => {
  return (
    <section className="w-full bg-surface">
      <HeaderLayout />
      <div className="container">
        <Outlet />
      </div>
      <p>footer</p>
    </section>
  );
};

export default MainLayout;
