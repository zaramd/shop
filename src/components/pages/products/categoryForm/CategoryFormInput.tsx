import { useFormikContext } from "formik";
import { useEffect, useMemo, useState } from "react";
import type { CategoryInterface } from "../../../../services/interface/CategoryInterface";
import { useCategoryData } from "../../../../services/query/data/DataQuery";
import { filterCategories } from "../../../../helper/Index";
import CategoryItem from "./CategoryItem";
import SearchInput from "../../../formComponent/input/SearchInput";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";
import type { CreateProductStepCategoryInterface } from "../../../../services/interface/ProductInterface";

interface PropsInterface {
  error?: string;
  defaultValue: number[];
}
const CategoryFormInput = ({ defaultValue, error }: PropsInterface) => {
  const { values, setFieldValue } =
    useFormikContext<CreateProductStepCategoryInterface>();
  const { data, isLoading } = useCategoryData();
  const categories: CategoryInterface[] | [] = data?.data ?? [];
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>(
    defaultValue ?? [],
  );
  const [search, setSearch] = useState<string>("");
  const filteredCategories = useMemo(
    () => filterCategories(categories, search),
    [categories, search],
  );
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;

  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 1,
          productPageValues: {
            category_ids: values.category_ids ?? [],
            isCompleted: values.isCompleted ?? false,
          },
        }),
      );
    }
  }, [saveThisStep]);
  const toggleSelectCategory = (selectedCategory: CategoryInterface) => {
    let updated = selectedCategoryIds.includes(selectedCategory.id)
      ? selectedCategoryIds.filter((c) => c !== selectedCategory.id)
      : [...selectedCategoryIds, selectedCategory.id];
    setSelectedCategoryIds(updated);
    setFieldValue("category_ids", updated ?? []);
  };

  return (
    <div className="flex flex-col gap-5 w-full">
      <SearchInput
        placeholderTitle="Search categories"
        customClass="w-full"
        setSearchValue={(value) => setSearch(value)}
      />
      <div className="w-full rounded-lg p-5 bg-white min-h-[40vh]">
        {isLoading && (
          <div className="flex items-center justify-center px-5 py-4">
            loading...
          </div>
        )}
        {!isLoading && !filterCategories.length && (
          <div className="flex items-center justify-center px-5 py-4">
            No Data Found
          </div>
        )}
        {!isLoading &&
          !!filteredCategories.length &&
          filteredCategories.map((category) => (
            <CategoryItem
              key={category.id}
              category={category}
              selectedIds={selectedCategoryIds}
              onToggle={(SelectedCategory) =>
                toggleSelectCategory(SelectedCategory)
              }
              isSearching={!!search.trim()}
            />
          ))}
      </div>
      <div className="min-h-6">
        <span className="text-red">{!!error && error}</span>
      </div>
    </div>
  );
};

export default CategoryFormInput;
