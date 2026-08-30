import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";

interface PropsInterface {
  attribute: AttributeSummaryInterface;
  selectedIds: number[];
  onToggle: (SelectedAttribute: AttributeSummaryInterface) => void;
}
const AttributeFilterItem = ({
  attribute,
  selectedIds,
  onToggle,
}: PropsInterface) => {
  const isChecked = selectedIds.includes(attribute.id);

  return (
    <div className="flex items-center justify-between">
      <label className="flex gap-1">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => onToggle(attribute)}
          className="w-4.75 h-4.75 rounded-xs border border-text-black"
        />
        <span className="font-normal text-sm leading-5.25 text-text-black">
          {attribute.name}
        </span>
      </label>
    </div>
  );
};

export default AttributeFilterItem;
