import { useEffect, useState } from "react";
import { useBrandData } from "../../../../services/query/data/DataQuery";
import type { BrandSummaryInterface } from "../../../../services/interface/BrandInterface";
import BrandFilterItem from "./BrandFilterItem";
import SearchInput from "../../../formComponent/input/SearchInput";

interface PropsInterface {
  selectedIds: number[];
  onToggle: (brand: BrandSummaryInterface) => void;
}

const BrandFilter = ({ selectedIds, onToggle }: PropsInterface) => {
  const { data, isLoading } = useBrandData();
  const brands = data ?? [];
  const [filteredBrands, setFilteredBrands] = useState<
    BrandSummaryInterface[] | []
  >(brands);

  useEffect(() => {
    setFilteredBrands(brands);
  }, [data]);

  const handleSearch = (value: string) => {
    if (!value) {
      setFilteredBrands(brands);
    } else {
      const updated = brands?.filter((brand) => brand.name_en.includes(value));
      setFilteredBrands(updated);
    }
  };

  return (
    <div className="w-full grid gap-2.5 p-4 rounded-lg bg-white">
      <h3>Brand:</h3>
      <SearchInput
        customClass="!bg-gray-95"
        placeholderTitle={`Search category...`}
        setSearchValue={(value) => handleSearch(value)}
      />
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid gap-1 h-25 overflow-y-scroll hide-scrollbar">
          {filteredBrands.map((brand) => (
            <BrandFilterItem
              key={brand.id}
              brand={brand}
              selectedIds={selectedIds}
              onToggle={(selectedBrand) => onToggle(selectedBrand)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BrandFilter;
