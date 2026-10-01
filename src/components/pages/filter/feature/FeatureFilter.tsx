import { useEffect, useState } from "react";
import type { FeatureSummaryInterface } from "../../../../services/interface/FeatureInterface";
import { useFeatureData } from "../../../../services/query/data/DataQuery";
import FeatureFilterItem from "./FeatureFilterItem";
import SearchInput from "../../../formComponent/input/SearchInput";

interface PropsInterface {
  selectedIds: number[];
  onToggle: (feature: FeatureSummaryInterface) => void;
}
const FeatureFilter = ({ selectedIds, onToggle }: PropsInterface) => {
  const { data, isLoading } = useFeatureData();
  const features = data ?? [];
  const [filteredFeatures, setFilteredFeatures] = useState<
    FeatureSummaryInterface[] | []
  >(features);

  useEffect(() => {
    setFilteredFeatures(features);
  }, [data]);

  const handleSearch = (value: string) => {
    if (!value) {
      setFilteredFeatures(features);
    } else {
      const updated = features?.filter((feature) =>
        feature.name.includes(value),
      );
      setFilteredFeatures(updated);
    }
  };

  return (
    <div className="w-full grid gap-2.5 p-4 rounded-lg bg-white">
      <h3>Feature:</h3>
      <SearchInput
        customClass="!bg-gray-95"
        placeholderTitle={`Search category...`}
        setSearchValue={(value) => handleSearch(value)}
      />
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid gap-1 h-25 overflow-y-scroll hide-scrollbar">
          {filteredFeatures.map((feature) => (
            <FeatureFilterItem
              key={feature.id}
              feature={feature}
              selectedIds={selectedIds}
              onToggle={(selectedFeature) => onToggle(selectedFeature)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FeatureFilter;
