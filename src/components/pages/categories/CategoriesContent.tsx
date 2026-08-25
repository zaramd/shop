import { useState } from "react";
import MainCard from "../../../components/card/MainCard";
import SearchInputWithBtn from "../../../components/formComponent/SearchInputWithBtn";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import RowVerticalIcon from "../../../components/icons/RowVerticalIcon";
import PageTitle from "../../../components/pages/PageTitle";
import { useGetCategories } from "../../../services/query/categories/CategoriesQuery";
import type {
  CategoryAllDataInterface,
  CategoryLevel,
} from "../../../services/interface/CategoryInterface";
import DeleteBtn from "../../../components/formComponent/btn/DeleteBtn";
import CheckBox from "../../../components/formComponent/CheckBox";

import CategoriesCards from "../../../components/pages/categories/CategoriesCards";
import { useCategoryDelete } from "../../../services/context/CategoryDeleteContext";

const CategoriesContent = () => {
  const { openBulkDeleteModal } = useCategoryDelete();
  const headerItems = ["Picture", "Name", "Icon", "Canonical", "Products", ""];
  const levelItems: { name: string; value: CategoryLevel }[] = [
    { name: "Main Categories", value: 1 },
    {
      name: "Subcategories",
      value: 2,
    },
    {
      name: "Branches",
      value: 3,
    },
  ];
  const [level, setLevel] = useState<CategoryLevel>(1);
  const [search, setSearch] = useState<string>("");
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [selectedCategories, setSelectedCategories] = useState<
    CategoryAllDataInterface[]
  >([]);
  const { data, isLoading } = useGetCategories({
    search,
    level,
  });
  const categories = data ? Object.values(data).flat() : [];

  const handleSerch = (value: string) => {
    setSearch(value);
  };

  const handleIsSelected = (
    category: CategoryAllDataInterface,
    isSelected: boolean,
  ) => {
    setSelectedCategories((prev) =>
      prev.filter((item) => item.id !== category.id),
    );
    if (isSelected) setSelectedCategories((prev) => [...prev, category]);
  };

  const handleSelectAll = (isSelected: boolean) => {
    setIsAllSelected(isSelected);
    if (isSelected) setSelectedCategories(categories);
    if (!isSelected) setSelectedCategories([]);
  };

  return (
    <section className="grid gap-2.5">
      <PageTitle
        icon={<RowVerticalIcon />}
        title="All Categories"
        to="/products/categories/create"
        btnIcon={<AddSquareIcon />}
        btnTitle="Add new category"
      />
      {/* ACTION HEADER PART */}
      <MainCard>
        <div className="w-full grid grid-cols-2 gap-5 items-center justify-between">
          <div className="flex items-center justify-start gap-5">
            {levelItems.map((l, index) => (
              <button
                key={index}
                onClick={() => setLevel(l.value)}
                type="button"
                className={`w-29.5 p-2.5 rounded-sm bg-white text-text-black text-center hover:text-white hover:bg-main-trinity
                  ${level == l.value && "shadow-[1px_1px_2px_0px_#2D4F52_inset,-1px_-1px_4px_0px_#5BB6BD_inset] bg-main-trinity! text-white!"}`}
              >
                <span className="font-normal text-sm leading-[98%]">
                  {l.name}
                </span>
              </button>
            ))}
          </div>
          <SearchInputWithBtn
            customClass="w-full"
            placeholderTitle="search in products"
            setSearchValue={(value) => handleSerch(value)}
          />
        </div>
      </MainCard>
      <MainCard>
        <div className="w-full flex gap-5 items-center justify-between">
          {/* SELECT ALL PART  */}
          <CheckBox
            bg="bg-white"
            handleIsSelected={(isSelected) => handleSelectAll(isSelected)}
          >
            <span className="font-medium text-sm leading-5.25 whitespace-nowrap">
              Select all
            </span>
          </CheckBox>
          <DeleteBtn
            isDisabled={!selectedCategories.length}
            handleClick={() => openBulkDeleteModal(selectedCategories)}
          />
        </div>
      </MainCard>
      {/* TABLE PART  */}
      <div className="grid gap-3">
        <div className="flex items-center justify-between w-full rounded-lg border border-primary-dark ">
          <span className="w-33.5 mx-2"></span>
          <div
            className={`w-full grid grid-cols-6 py-2.5 px-3.5 gap-5 items-center justify-around`}
          >
            {headerItems.map((item, index) => (
              <span
                key={index}
                className="font-medium text-sm leading-5.25 justify-items-start"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="inner-shadow-bottom">
          <div className="flex flex-col items-start gap-2.5 h-[calc(86vh-230px)] overflow-y-scroll hide-scrollbar">
            {isLoading && (
              <div className="grid items-center justify-center w-full h-full">
                <span className="font-medium text-sm leading-5.25 p-10 bg-surface-inside rounded-lg text-gray-80">
                  Loading.....
                </span>
              </div>
            )}

            {!categories.length && !isLoading ? (
              <div className="grid items-center justify-center w-full h-full">
                <span className="font-medium text-sm leading-5.25 p-10 bg-surface-inside rounded-lg text-gray-80">
                  No Data!
                </span>
              </div>
            ) : (
              Object.entries(data ?? {}).map(([categoryName, categories]) => (
                <MainCard
                  key={categoryName}
                  customClass="relative overflow-hidden pt-[54px]"
                >
                  <div className="absolute -top-1 left-0  bg-white rounded-br-lg py-2.5 px-5 shadow-[-1px_-1px_2px_0px_#1515154D_inset]">
                    <span className="font-semibold text-sm leading-6">
                      {categoryName}
                    </span>
                  </div>
                  <CategoriesCards
                    categories={categories}
                    isAllSelected={isAllSelected}
                    handleIsSelected={(category, isSelected) =>
                      handleIsSelected(category, isSelected)
                    }
                  />
                </MainCard>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesContent;
