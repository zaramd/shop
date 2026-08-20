import { useEffect, useState } from "react";
import { useCategoryData } from "../../../services/query/data/DataQuery";
import SearchInput from "../../formComponent/SearchInput";
import CategoryFilterItem from "./CategoryFilterItem";
import type { CategoryInterface } from "../../../helper/Interfaces";

interface PropsInterface {
  selectedIds: number[];
  onToggle: (id: number) => void;
}

const CategoryFilter = ({ selectedIds, onToggle }: PropsInterface) => {
  const { data, isLoading } = useCategoryData();
  const [categories, setCategories] = useState<CategoryInterface[] | []>(
    data?.data ?? [],
  );

  useEffect(() => {
    setCategories(data?.data ?? []);
  }, [data]);

  const handleSearch = (value: string) => {
    if (!value) return setCategories(data?.data ?? []);
    setCategories(() =>
      data?.data
        ? data?.data.filter((category) => category.name.includes(value))
        : [],
    );
  };

  return (
    <div className="w-full grid gap-2.5 p-4 rounded-lg bg-white">
      <h3>category:</h3>
      <SearchInput
        customClass="!bg-gray-95"
        placeholderTitle={`Search category...`}
        setSearchValue={(value) => handleSearch(value)}
      />
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        categories.map((category) => (
          <CategoryFilterItem
            key={category.id}
            category={category}
            selectedIds={selectedIds}
            onToggle={(id) => onToggle(id)}
          />
        ))
      )}
    </div>
  );
};

export default CategoryFilter;
