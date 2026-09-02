import DashboardIcon from "../../icons/DashboardIcon";
// import StoreIcone from "../../icons/StoreIcone";
import type { navListInterface } from "../../../services/interface/Interfaces";
import SidebarItem from "./SidebarItem";
import ShopingCartIcon from "../../icons/ShopingCartIcon";

const Navbar = () => {
  const navLists: navListInterface[] = [
    {
      name: "dashboard",
      to: "/dashboard",
      icon: <DashboardIcon />,
      hasChildren: false,
      children: [],
    },
    // {
    //   name: "store",
    //   to: "/store",
    //   icon: <StoreIcone />,
    //   hasChildren: true,
    //   children: [
    //     {
    //       name: "Overview",
    //       to: "/Overview",
    //     },
    //     {
    //       name: "Sales",
    //       to: "/sales",
    //     },
    //     {
    //       name: "Price Updates",
    //       to: "/price-updates",
    //     },
    //   ],
    // },
    {
      name: "Products",
      to: "/products",
      icon: <ShopingCartIcon />,
      hasChildren: true,
      children: [
        { name: "All products", to: "/products" },
        { name: "Add new product", to: "/products/create" },
        { name: "categories", to: "/products/categories" },
        { name: "attibutes", to: "/products/attributes" },
        { name: "colors", to: "/products/colors" },
        { name: "Aspecial Tag", to: "/products/colors" },
        { name: "guarantees", to: "/products/guarantees" },
        { name: "brands", to: "/products/brands" },
        { name: "General Attribute", to: "/products/features" },
      ],
    },
  ];

  return (
    <div className="w-50 min-h-[calc(100vh-71px)] bg-primary-dark pl-2.5 pt-8">
      <div className="sticky top-26.25 ">
        {navLists.map((navList) => (
          <SidebarItem key={navList.name} navList={navList} />
        ))}
      </div>
    </div>
  );
};

export default Navbar;
