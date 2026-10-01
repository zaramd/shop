import { useEffect, useState } from "react";
import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";
import { useAttributeData } from "../../../../services/query/data/DataQuery";
import AttributeFilterItem from "./AttributeFilterItem";
import SearchInput from "../../../formComponent/input/SearchInput";

interface PropsInterface {
  selectedIds: number[];
  onToggle: (attribute: AttributeSummaryInterface) => void;
}
const AttributeFilter = ({ selectedIds, onToggle }: PropsInterface) => {
  const { data, isLoading } = useAttributeData();
  const attributes = data ?? [];
  const [filteredAttributes, setFilteredAttributes] = useState<
    AttributeSummaryInterface[] | []
  >(attributes);

  useEffect(() => {
    setFilteredAttributes(attributes);
  }, [data]);

  const handleSearch = (value: string) => {
    if (!value) {
      setFilteredAttributes(attributes);
    } else {
      const updated = attributes?.filter((attribute) =>
        attribute.name.includes(value),
      );
      setFilteredAttributes(updated);
    }
  };

  return (
    <div className="w-full grid gap-2.5 p-4 rounded-lg bg-white">
      <h3>Attribute:</h3>
      <SearchInput
        customClass="!bg-gray-95"
        placeholderTitle={`Search category...`}
        setSearchValue={(value) => handleSearch(value)}
      />
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid gap-1 h-25 overflow-y-scroll hide-scrollbar">
          {filteredAttributes.map((attribute) => (
            <AttributeFilterItem
              key={attribute.id}
              attribute={attribute}
              selectedIds={selectedIds}
              onToggle={(selectedAttribute) => onToggle(selectedAttribute)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AttributeFilter;
