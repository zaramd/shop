import { useCallback, useMemo, useRef, useState } from "react";
import { ArrowDownIcon } from "../../icons/ArrowDownIcon";
import { useCategoryData } from "../../../services/query/data/DataQuery";
import type {
  CategoryInterface,
  CategorySummaryInterface,
} from "../../../services/interface/CategoryInterface";
import CategoryFilterItem from "../../pages/filter/CategoryFilterItem";
import { useFormikContext } from "formik";
import { filterCategories } from "../../../helper/Index";
import useClickOutside from "../../../services/hooks/Index";

interface PropsInterface {
  title: string;
  name: string;
  placeHolder: string;
  isRequired?: boolean;
  error?: string;
  titleCustomClass?: string;
  defaultCategory?: CategorySummaryInterface;
}

const LabeledCategorySelectboxInput = ({
  title,
  name,
  placeHolder,
  isRequired = false,
  error,
  defaultCategory,
  titleCustomClass,
}: PropsInterface) => {
  const { setFieldValue } = useFormikContext();
  const { data } = useCategoryData();
  const categories: CategoryInterface[] | [] = data?.data ?? [];
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] =
    useState<CategorySummaryInterface | null>(defaultCategory ?? null);
  const selectedCategoryId = selectedCategory?.id;
  const [search, setSearch] = useState<string>("");
  const filteredCategories = useMemo(
    () => filterCategories(categories, search),
    [categories, search],
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside(containerRef, handleClickOutside);

  const toggleSelectCategory = (category: CategoryInterface) => {
    const updated = selectedCategory?.id == category.id ? null : category;
    setSelectedCategory(updated);
    setFieldValue(name, updated?.id);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
  };

  return (
    <div className="mb-0.5">
      <div className="flex gap-2.5">
        <div
          className={`bg-white border border-white text-primary-dark p-3.75 rounded-lg h-fit ${titleCustomClass}`}
        >
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            {title}
            {isRequired && "*"}:
          </span>
        </div>
        <div className="w-full relative" ref={containerRef}>
          <div
            className={`w-full border-2 border-white bg-white rounded-lg p-2.75 text-md font-medium leading-5.25 text-text-black hide-scrollbar transition-all
               ${!!error && "border-red!"}  ${isOpen && "border-primary-dark!"}`}
          >
            <div className="flex items-center justify-between">
              <div
                className="w-full flex gap-2.5"
                onClick={() => setIsOpen(true)}
              >
                <input
                  type="text"
                  value={search}
                  placeholder={placeHolder}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="py-1"
                />
                <div className="flex gap-2.5">
                  {selectedCategory && (
                    <div className="border border-primary-dark rounded-lg p-1">
                      {selectedCategory.name}
                    </div>
                  )}
                </div>
              </div>

              <button type="button" onClick={() => setIsOpen((prev) => !prev)}>
                <span>
                  <ArrowDownIcon rotate={`${isOpen ? "180deg" : "0deg"}`} />
                </span>
              </button>
            </div>
            <div
              className={`absolute z-10 border-x-2 bg-white left-0 w-full grid overflow-hidden transition-all ease-in-out duration-500 max-h-0 rounded-b-lg 
               ${isOpen ? "max-h-100! border-b-2 border-primary-dark!" : ""} ${!!error && " border-red!"}`}
            >
              <div className="px-5 py-4 grid gap-1">
                {!!filteredCategories.length ? (
                  filteredCategories.map((category) => (
                    <CategoryFilterItem
                      key={category.id}
                      category={category}
                      selectedIds={
                        selectedCategoryId ? [selectedCategoryId] : []
                      }
                      onToggle={(SelectedCategory) =>
                        toggleSelectCategory(SelectedCategory)
                      }
                      isSearching={!!search.trim()}
                    />
                  ))
                ) : (
                  <div className="flex items-center justify-center px-5 py-4">
                    No Data Found
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="min-h-6">
            <span className="text-red">{!!error && error}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LabeledCategorySelectboxInput;
