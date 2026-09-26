import { useSortable } from "@dnd-kit/sortable";
import { useAddAttributeModal } from "../../../../services/context/product/AddAttributeModalContext";
import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";
import type { AttributeInterface } from "../../../../services/interface/ProductInterface";
import CloseCircleIcon from "../../../icons/CloseCircleIcon";
import EditTwoIcon from "../../../icons/EditTwoIcon";
import MenuIcon from "../../../icons/MenuIcon";
import BooleanAttribute from "./BooleanAttribute";
import MultipleOptionAttribute from "./MultipleOptionAttribute";
import SingleOptionAttribute from "./SingleOptionAttribute";
import TextAttribute from "./TextAttribute";
import { CSS } from "@dnd-kit/utilities";

interface PropsInterface {
  attribute: AttributeSummaryInterface & {
    values: AttributeInterface;
  };
}

const AddedAttributeCard = ({ attribute }: PropsInterface) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: attribute.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const { removeAttributeFromTable, addSelectedAttribute } =
    useAddAttributeModal();
  const isText = attribute?.type == "TEXT";
  const isBoolean = attribute?.type == "BOOLEAN";
  const isSingleOption = attribute?.type == "SINGLE_OPTION";
  const isMultipleOption = attribute?.type == "MULTIPLE_OPTION";
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="grid gap-5 bg-white p-2.5 rounded-sm"
    >
      {/* HEADER  */}
      <div className="flex items-center justify-between">
        {/* IMAGE & NAME  */}
        <div className="flex items-center justify-center gap-1.25">
          <img className="w-6 h-6" src={attribute.media.icon.file} />
          <span className="font-medium text-sm leading-[178%] tracking-[-0.01em]">
            {attribute.name}:
          </span>
        </div>
        {/* REORDER EDIT DELETE PART  */}
        <div className="flex gap-2 items-center justify-center">
          <button type="button" onClick={() => addSelectedAttribute(attribute)}>
            <span className="text-text-red">
              <EditTwoIcon />
            </span>
          </button>
          <button
            type="button"
            onClick={() => removeAttributeFromTable(attribute.id)}
          >
            <span className="text-red">
              <CloseCircleIcon />
            </span>
          </button>
          <button
            {...attributes}
            {...listeners}
            className="cursor-grab text-text-black"
            type="button"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
      {isText && <TextAttribute attribute={attribute} />}
      {isBoolean && <BooleanAttribute attribute={attribute} />}
      {isSingleOption && <SingleOptionAttribute attribute={attribute} />}
      {isMultipleOption && <MultipleOptionAttribute attribute={attribute} />}
    </div>
  );
};

export default AddedAttributeCard;
