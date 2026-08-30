import type { BrandSummaryInterface } from "../../../../services/interface/BrandInterface";

interface PropsInterface {
  brand: BrandSummaryInterface;
  selectedIds: number[];
  onToggle: (SelectedBrand: BrandSummaryInterface) => void;
}
const BrandFilterItem = ({
  brand,
  selectedIds,
  onToggle,
}: PropsInterface) => {
  const isChecked = selectedIds.includes(brand.id);
console.log(brand)
  return (
    <div className="flex items-center justify-between">
      <label className="flex gap-1">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => onToggle(brand)}
          className="w-4.75 h-4.75 rounded-xs border border-text-black"
        />
        <span className="font-normal text-sm leading-5.25 text-text-black">
          {brand.name_en}
        </span>
      </label>
    </div>
  );
};

export default BrandFilterItem;
