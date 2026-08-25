import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import TrashIcon from "../../icons/TrashIcon";
import MenuIcon from "../../icons/MenuIcon";
import type { CreateAttributeOptionsInterface } from "../../../services/interface/AttributeInterface";
import type { UniqueIdentifier } from "@dnd-kit/core";

interface SortableItemProps {
  option: CreateAttributeOptionsInterface;
  onDelete: (id: UniqueIdentifier) => void;
}

const OptionCard = ({ option, onDelete }: SortableItemProps) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: option.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center justify-between bg-white border border-primary-primary rounded-lg p-2.5"
    >
      <button
        type="button"
        onClick={() => onDelete(option.id)}
        className="text-red"
      >
        <TrashIcon />
      </button>

      <span>{option.name_en}</span>

      <button
        {...attributes}
        {...listeners}
        className="cursor-grab text-text-black"
        type="button"
      >
        <MenuIcon />
      </button>
    </div>
  );
};

export default OptionCard;
