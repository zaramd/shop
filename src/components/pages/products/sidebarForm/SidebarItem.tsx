import { useState } from "react";
import type {
  InsourceSidebarInterface,
  OutsourceSidebarInterface,
} from "../../../../services/interface/ProductInterface";
import MenuIcon from "../../../icons/MenuIcon";
import { ArrowDownIcon } from "../../../icons/ArrowDownIcon";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import { EditIcon } from "../../../icons/EditIcon";

interface PropsInterface {
  sidebar:
    | Partial<InsourceSidebarInterface>
    | Partial<OutsourceSidebarInterface>;
}
const SidebarItem = ({ sidebar }: PropsInterface) => {
  const [isMore, setIsMore] = useState<boolean>(false);
  const handleIsChecked = (value: boolean) => {
    console.log(value);
  };
  return (
    <div className="grid rounded-lg overflow-hidden">
      {/* Header  */}
      <div className="flex items-center justify-between p-5 bg-white">
        <MenuIcon />
        {/* active and type  */}
        <div className="flex items-center justify-center gap-2.5">
          {sidebar.type == "BLOG" ? "Blog" : "Video"}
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
        <button onClick={() => setIsMore((prev) => !prev)}>
          <span>
            <ArrowDownIcon rotate={`${isMore ? "180deg" : "0deg"}`} />
          </span>
        </button>
        {/* {sidebar.type == "BLOG" && <BlogItem blog={sidebar} />} */}
      </div>
      <div
        className={`bg-surface-1 overflow-hidden transition-all ${isMore ? "max-h-[160px]" : "max-h-0"}`}
      >
        <div className="flex items-center justify-between p-5">
          <img src="" />
          <div className="grid gap-2.5">
            <span className="font-medium text-md leading-6 text-text-black">
              Title:
            </span>
            <span className="font-medium text-md leading-6 text-text-black">
              Link:
            </span>
          </div>
          <ActionBtn title="edit" icon={<EditIcon />} />
        </div>
      </div>
    </div>
  );
};

export default SidebarItem;
