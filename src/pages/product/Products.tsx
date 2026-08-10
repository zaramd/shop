import React from "react";
import PageTitle from "../../components/pages/PageTitle";
import BagTwoIcon from "../../components/icons/BagTwoIcon";
import AddSquareIcon from "../../components/icons/AddSquareIcon";
import DocumentTextIcon from "../../components/icons/DocumentTextIcon";
import ActionBtn from "../../components/formComponent/btn/ActionBtn";
import MainCard from "../../components/card/MainCard";
import DeleteBtn from "../../components/formComponent/btn/DeleteBtn";
import SearchInput from "../../components/formComponent/SearchInput";
import TableLayout from "../../components/layouts/table/TableLayout";
import type { ColumnTable } from "../../helper/Interfaces";
import MoreSquareIcon from "../../components/icons/MoreSquareIcon";
import TableRowLayout from "../../components/layouts/table/TableRowLayout";
import FilterIcon from "../../components/icons/FilterIcon";
import Filter from "../../components/pages/products/Filter";

type Product = {
  id: number;
  code: string;
  name: string;
  price: number;
  stock: string;
  category: string;
  status: "Available" | "Not Available";
};

const Products = () => {
  const headerItems = [
    "Product code",
    "Product name",
    "Price",
    "stock",
    "category",
    "status",
    "",
  ];
  const products: Product[] = [
    {
      id: 1,
      code: "#17489",
      name: "Redmi Note 10",
      price: 14500000,
      stock: "Available",
      category: "Available",
      status: "Available",
    },
    {
      id: 2,
      code: "#17490",
      name: "iPhone 15",
      price: 82000000,
      stock: "Available",
      category: "Not Available",
      status: "Not Available",
    },
    {
      id: 2,
      code: "#17490",
      name: "iPhone 15",
      price: 82000000,
      stock: "Available",
      category: "Not Available",
      status: "Not Available",
    },
    {
      id: 2,
      code: "#17490",
      name: "iPhone 15",
      price: 82000000,
      stock: "Available",
      category: "Not Available",
      status: "Not Available",
    },
    {
      id: 2,
      code: "#17490",
      name: "iPhone 15",
      price: 82000000,
      stock: "Available",
      category: "Not Available",
      status: "Not Available",
    },
    {
      id: 2,
      code: "#17490",
      name: "iPhone 15",
      price: 82000000,
      stock: "Available",
      category: "Not Available",
      status: "Not Available",
    },
    {
      id: 2,
      code: "#17490",
      name: "iPhone 15",
      price: 82000000,
      stock: "Available",
      category: "Not Available",
      status: "Not Available",
    },
    {
      id: 2,
      code: "#17490",
      name: "iPhone 15",
      price: 82000000,
      stock: "Available",
      category: "Not Available",
      status: "Not Available",
    },
    {
      id: 2,
      code: "#17490",
      name: "iPhone 15",
      price: 82000000,
      stock: "Available",
      category: "Not Available",
      status: "Not Available",
    },
  ];

  const handleDelete = (product: Product) => {
    console.log(product.id);
  };

  const handleDetails = (product: Product) => {
    console.log(product);
  };

  const handleCheck = (product: Product) => {
    console.log(product.id);
  };
  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<BagTwoIcon />}
        title="All products"
        to="/products/create"
        btnIcon={<AddSquareIcon />}
        btnTitle="Add new product"
      />
      {/* Action header part  */}
      <MainCard>
        <div className="w-full flex gap-5 items-center justify-between">
          {/* select all  */}
          <div className="flex gap-1 item-center">
            <input
              type="checkbox"
              className="w-4.75 h-4.75 rounded-xs border  border-text-black"
            />
            <span className="font-medium text-sm leading-5.25">Select all</span>
          </div>
          {/* Move to draft button  */}
          <ActionBtn
            isDark={false}
            icon={<DocumentTextIcon />}
            title="Move to draft"
          />
          <DeleteBtn />
          <div className="flex gap-2">
            <SearchInput
              customClass="w-[640px]"
              placeholderTitle="search in products"
            />
            <ActionBtn isDark={true} title="search" />
          </div>
        </div>
      </MainCard>
      <div className="grid gap-4 grid-cols-8">
        <div className="col-span-6">
          <TableLayout
            headerItems={headerItems}
            nodDataExist={!products.length}
            notExistBodyTitle="No products found."
          >
            {products.map((product) => (
              <TableRowLayout gridColsCount={7}>
                <div>{product.code}</div>
                <div>{product.name}</div>
                <div>{product.price}</div>
                <div>{product.stock}</div>
                <div>{product.category}</div>
                <div>{product.status}</div>
              </TableRowLayout>
            ))}
          </TableLayout>
        </div>
        <MainCard customClass="col-span-2 inner-shadow-bottom flex-col gap-3.75 justify-start items-start">
          <PageTitle icon={<FilterIcon />} title="Filter by" />
          <Filter title="categories" datas={["apple", "samsung", "Huawei"]} />
          <Filter title="brands" datas={["apple", "samsung", "Huawei"]} />
          <Filter title="Other cases" datas={["apple", "samsung", "Huawei"]} />
        </MainCard>
      </div>
    </section>
  );
};

export default Products;
