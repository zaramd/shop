import type { ColorItemInterface } from "../../../../services/interface/ProductInterface";

interface PropsInterface {
  colorItems: ColorItemInterface[];
  selectedColorId?: number;
  setSelectedColor: (colorId: number) => void;
}
const SelectColor = ({
  colorItems,
  selectedColorId,
  setSelectedColor,
}: PropsInterface) => {
  return (
    <div className="flex gap-5 overflow-x-scroll hide-scrollbar">
      {colorItems.map((colorItem) => {
        const isSelected = colorItem.color_id === selectedColorId;
        return (
          <button
            key={colorItem.color_id}
            title={colorItem.color.name_en}
            className={`w-30 flex-nowrap flex gap-1.25 items-center justify-center p-2.5
               rounded-sm transition-all ${isSelected ? "bg-main-trinity text-white shadow-[1px_1px_2px_0px_#2D4F52_inset,-1px_-1px_4px_0px_#5BB6BD_inset]" : "bg-white text-text-black hover:shadow-[inset_1px_1px_2px_0px_#00000040,inset_-1px_-1px_4px_0px_#FFFFFF]"}`}
            onClick={() => setSelectedColor(colorItem.color_id)}
          >
            <img
              className={`w-5.75 h-5.75 rounded-[10px] border-2 transition-all ${isSelected ? "border-main-secondary" : "border-surface-inside"}`}
              src={colorItem.color.media.icon.file}
            />
            <span className="font-normal text-sm leading-[98%] truncate">
              {colorItem.color.name_en}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default SelectColor;
