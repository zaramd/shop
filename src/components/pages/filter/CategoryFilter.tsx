import { useEffect, useMemo, useState } from "react";
import { useCategoryData } from "../../../services/query/data/DataQuery";
import CategoryFilterItem from "./CategoryFilterItem";
import type { CategoryInterface } from "../../../services/interface/CategoryInterface";
import { filterCategories } from "../../../helper/Index";
import SearchInput from "../../formComponent/input/SearchInput";

interface PropsInterface {
  selectedIds: number[];
  onToggle: (id: CategoryInterface) => void;
}

const CategoryFilter = ({ selectedIds, onToggle }: PropsInterface) => {
  const { data, isLoading } = useCategoryData();
  const [categories, setCategories] = useState<CategoryInterface[] | []>(
    data?.data ?? [],
  );
  const [search, setSearch] = useState("");
  const filteredCategories = useMemo(
    () => filterCategories(categories, search),
    [categories, search],
  );

  useEffect(() => {
    setCategories(data?.data ?? []);
  }, [data]);

  const handleSearch = (value: string) => {
    setSearch(value);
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
        <div className="flex flex-col gap-1 h-35  overflow-y-scroll hide-scrollbar">
          {filteredCategories.map((category) => (
            <CategoryFilterItem
              key={category.id}
              category={category}
              selectedIds={selectedIds}
              onToggle={(selectedCategory) => onToggle(selectedCategory)}
              isSearching={!!search.trim()}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryFilter;
