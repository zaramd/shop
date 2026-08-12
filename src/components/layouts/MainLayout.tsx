import { AnimatePresence, motion } from "motion/react";
import { useLocation } from "react-router";
import { Outlet } from "react-router";
import HeaderLayout from "./HeaderLayout";
import SidebareLayout from "./sidebar/SidebarLayout";

const MainLayout = () => {
  const location = useLocation();
  return (
    <section className="w-full bg-surface">
      <HeaderLayout />
      <div className="container flex">
        <SidebareLayout />
        <div className="bg-white w-full p-5 max-h-[calc(100vh-71px)] overflow-y-auto hide-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default MainLayout;
