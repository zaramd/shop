import { useState } from "react";
import type {
  InsourceSidebarInterface,
  OutsourceSidebarInterface,
  SidebarStatus,
} from "../../../../services/interface/ProductInterface";
import MenuIcon from "../../../icons/MenuIcon";
import { ArrowDownIcon } from "../../../icons/ArrowDownIcon";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import { EditIcon } from "../../../icons/EditIcon";
import OutsourceItem from "./OutsourceItem";
import InsourceItem from "./InsourceItem";
import { useAddSidebarModal } from "../../../../services/context/product/AddSidebarModalContext";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface PropsInterface {
  sidebar: InsourceSidebarInterface | OutsourceSidebarInterface;
  index: number;
}
const SidebarItem = ({ sidebar }: PropsInterface) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: sidebar.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  const [isMore, setIsMore] = useState<boolean>(false);
  const { openEditModal, handleStatus } = useAddSidebarModal();

  const handleIsChecked = (value: boolean) => {
    const status: SidebarStatus = value ? "ACTIVE" : "INACTIVE";
    handleStatus(sidebar.id, status);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="grid rounded-lg overflow-hidden"
    >
      {/* Header  */}
      <div className="flex items-center justify-between p-5 bg-white">
        {/* Reorder part  */}
        <button
          {...attributes}
          {...listeners}
          className="cursor-grab text-text-black"
          type="button"
        >
          <MenuIcon />
        </button>
        {/* active and type  */}
        <div className="flex items-center justify-center gap-2.5">
          <span className="font-medium text-md leading-6 text-text-black">
            {sidebar.type == "BLOG" ? "Blog" : "Video"}
          </span>
          <label className="flex items-center gap-2 cursor-pointer">
            <div className="relative">
              <input
                type="checkbox"
                checked={sidebar.status == "ACTIVE"}
                onChange={(e) => handleIsChecked(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9.5 h-3.75 bg-gray-300 rounded-[18px] shadow-[inset_0px_0px_5px_0px_#00000080] peer-checked:bg-primary-dark transition-colors" />
              <div className="absolute top-0 left-0 w-3.75 h-3.75 bg-[#E4E4FF] rounded-full shadow-[1px_0px_2px_0px_#00000057] transition-transform peer-checked:translate-x-7" />
            </div>
          </label>
        </div>
        <button type="button" onClick={() => setIsMore((prev) => !prev)}>
          <span>
            <ArrowDownIcon rotate={`${isMore ? "180deg" : "0deg"}`} />
          </span>
        </button>
      </div>
      <div
        className={`bg-surface-1 overflow-hidden transition-all ${isMore ? "max-h-40" : "max-h-0"}`}
      >
        <div className="flex items-center justify-between p-5">
          {sidebar.source == "INSOURCE" && (
            <InsourceItem sidebar={sidebar as InsourceSidebarInterface} />
          )}
          {sidebar.source == "OUTSOURCE" && (
            <OutsourceItem sidebar={sidebar as OutsourceSidebarInterface} />
          )}
          <ActionBtn
            title="edit"
            icon={<EditIcon />}
            onclick={() => openEditModal(sidebar)}
          />
        </div>
      </div>
    </div>
  );
};

export default SidebarItem;
