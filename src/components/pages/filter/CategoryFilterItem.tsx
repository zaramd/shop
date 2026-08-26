import { useEffect, useState } from "react";
import type { CategoryInterface } from "../../../services/interface/CategoryInterface";
import ArrowDownOutlineIcon from "../../icons/ArrowDownOutlineIcon";

interface PropsInterface {
  category: CategoryInterface;
  selectedIds: number[];
  onToggle: (SelectedCategory: CategoryInterface) => void;
  isSearching?: boolean;
}

const CategoryFilterItem = ({
  category,
  selectedIds,
  onToggle,
  isSearching = false,
}: PropsInterface) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const hasChildren = !!category.children?.length;
  const isChecked = selectedIds.includes(category.id);
  useEffect(() => {
    if (isSearching && hasChildren) {
      setIsOpen(true);
    }
  }, [isSearching, hasChildren]);

  return (
    <div className="grid">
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
          className={`grid ml-5 overflow-hidden transition-all ease-in-out duration-500 ${
            isOpen ? "grid-rows-[1fr] mt-2.5" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            {category.children!.map((child) => (
              <CategoryFilterItem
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
    </div>
  );
};

export default CategoryFilterItem;
