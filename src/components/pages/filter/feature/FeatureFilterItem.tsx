import type { FeatureSummaryInterface } from "../../../../services/interface/FeatureInterface";

interface PropsInterface {
  feature: FeatureSummaryInterface;
  selectedIds: number[];
  onToggle: (SelectedFeature: FeatureSummaryInterface) => void;
}
const FeatureFilterItem = ({
  feature,
  selectedIds,
  onToggle,
}: PropsInterface) => {
  const isChecked = selectedIds.includes(feature.id);

  return (
    <div className="flex items-center justify-between">
      <label className="flex gap-1">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => onToggle(feature)}
          className="w-4.75 h-4.75 rounded-xs border border-text-black"
        />
        <span className="font-normal text-sm leading-5.25 text-text-black">
          {feature.name}
        </span>
      </label>
    </div>
  );
};

export default FeatureFilterItem;
