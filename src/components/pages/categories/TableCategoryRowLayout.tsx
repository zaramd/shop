import React, { useEffect, useState } from "react";
import type { CategoryAllDataInterface } from "../../../services/interface/CategoryInterface";
import MenuIcon from "../../icons/MenuIcon";
import EditIconBtn from "../../formComponent/btn/EditIconBtn";
import DeleteIconBtn from "../../formComponent/btn/DeleteIconBtn";
import { useNavigate } from "react-router";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useCategoryDelete } from "../../../services/context/CategoryDeleteContext";

interface PropsInterface {
  category: CategoryAllDataInterface;
  handleIsSelected: (isSelected: boolean) => void;
  isSelectedDefaultValue?: boolean;
}

const TableCategoryRowLayout = ({
  category,
  handleIsSelected,
  isSelectedDefaultValue = false,
}: PropsInterface) => {
  const { openDeleteModal } = useCategoryDelete();
  const navigate = useNavigate();
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: category.id });
  const [isSelected, setIsSelected] = useState(isSelectedDefaultValue);
  const handleIsChecked = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSelected(e.target.checked);
    handleIsSelected(e.target.checked);
  };
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  useEffect(() => {
    setIsSelected(isSelectedDefaultValue);
  }, [isSelectedDefaultValue]);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`w-full flex items-center justify-between transition-all ${isSelected && "border-2 bg-primary-dark rounded-lg"}`}
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className={`mx-2 flex gap-2 ${isSelected && "text-white"}`}
      >
        <MenuIcon />
      </button>
      <div className="flex items-center py-2.5 px-3.5 w-full bg-white rounded-lg hover:bg-gray-95">
        <label className="relative cursor-pointer mr-10.25">
          <input
            type="checkbox"
            className="peer sr-only"
            checked={isSelected}
            onChange={handleIsChecked}
          />

          <div className="flex items-center justify-center w-4.75 h-4.75 border-0 bg-gray-80 mx-2 rounded-xs">
            <span
              className={`text-black opacity-0 transition-all ${isSelected && "opacity-100"}`}
            >
              ✓
            </span>
          </div>
        </label>
        <div className="grid grid-cols-6 gap-5 w-full items-center">
          <div>
            <img
              className="w-19.5 h-15"
              src={category.media.main.file}
              alt=""
            />
          </div>
          <div>
            <span className="font-medium text-sm leading-5.25">
              {category.name}
            </span>
          </div>
          <div>
            <img className="w-11 h-11" src={category.media.icon.file} alt="" />
          </div>
          <div>
            <span className="font-medium text-sm leading-5.25">
              {category.canonical}
            </span>
          </div>
          <div>
            <span className="font-normal text-sm leading-5.25">
              {category.products_count} Products
            </span>
          </div>
          <div className="flex gap-2 items-center justify-center">
            {/* EDIT BTN */}
            <EditIconBtn
              handleOnClick={() => navigate(`edit/${category.id}`)}
            />
            {/* DELETE BTN  */}
            <DeleteIconBtn handleOnClick={() => openDeleteModal(category)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableCategoryRowLayout;
