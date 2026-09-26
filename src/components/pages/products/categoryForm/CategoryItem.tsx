import { useEffect, useState } from "react";
import type { CategoryInterface } from "../../../../services/interface/CategoryInterface";
import ArrowDownOutlineIcon from "../../../icons/ArrowDownOutlineIcon";

interface PropsInterface {
  category: CategoryInterface;
  selectedIds: number[];
  onToggle: (SelectedCategory: CategoryInterface) => void;
  isSearching?: boolean;
}

const CategoryItem = ({
  category,
  selectedIds,
  onToggle,
  isSearching = false,
}: PropsInterface) => {
  const hasChildren = !!category.children?.length;
  const isChecked = selectedIds.includes(category.id);
  const [isOpen, setIsOpen] = useState<boolean>(isChecked ?? false);
  useEffect(() => {
    if (isSearching && hasChildren) {
      setIsOpen(true);
    }
  }, [isSearching, hasChildren]);

  return (
    <>
      <div className="flex items-center justify-between">
        <label className="flex gap-1">
          <input
            type="checkbox"
            checked={isChecked}
            onChange={() => onToggle(category)}
            className="w-4.75 h-4.75 rounded-xs border border-text-black"
          />
          <span className="font-normal text-sm leading-5.25 text-text-black">
            {category.name}
          </span>
        </label>

        {hasChildren && (
          <button type="button" onClick={() => setIsOpen((prev) => !prev)}>
            <ArrowDownOutlineIcon rotate={isOpen ? "180deg" : "0deg"} />
          </button>
        )}
      </div>

      {hasChildren && (
        <div
          className={`grid ml-5 transition-all ease-in-out duration-500 overflow-y-scroll hide-scrollbar ${
            isOpen ? "max-h-100 mt-2.5 " : "max-h-0"
          }`}
        >
          <div>
            {category.children!.map((child) => (
              <CategoryItem
                key={child.id}
                category={child}
                selectedIds={selectedIds}
                onToggle={(selectedCategory) => onToggle(selectedCategory)}
                isSearching={isSearching}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default CategoryItem;
