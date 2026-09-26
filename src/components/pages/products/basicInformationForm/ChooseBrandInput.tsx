import { useEffect, useState } from "react";
import EditTwoIcon from "../../../icons/EditTwoIcon";
import ModalLayout from "../../../modal/ModalLayout";
import { useBrandData } from "../../../../services/query/data/DataQuery";
import RecordCircleIcon from "../../../icons/RecordCircleIcon";
import { type BrandSummaryInterface } from "../../../../services/interface/BrandInterface";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import { useFormikContext } from "formik";
import SearchInput from "../../../formComponent/input/SearchInput";

interface PropsInterface {
  error?: string;
  titleCustomClass?: string;
  isRequired: boolean;
  defaultValue?: number;
}

const ChooseBrandInput = ({
  error,
  titleCustomClass,
  isRequired,
  defaultValue,
}: PropsInterface) => {
  const { setFieldValue, getFieldProps } = useFormikContext();
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(!!defaultValue);
  const { data, isLoading } = useBrandData();
  const brands = data ?? [];
  const [selectedBrand, setSelectedBrand] =
    useState<BrandSummaryInterface | null>();
  const [filteredBrands, setFilteredBrands] = useState<BrandSummaryInterface[]>(
    [],
  );

  useEffect(() => {
    if (brands) {
      setFilteredBrands(brands);
      setSelectedBrand(
        brands.find((b) => b.id == getFieldProps("brand_id").value),
      );
    }
  }, [brands]);

  const handleSearch = (searchValue: string) => {
    if (!searchValue) {
      setFilteredBrands(brands ?? []);
    } else {
      setFilteredBrands(
        brands?.filter((brands) =>
          brands.name_en.toLowerCase().includes(searchValue.toLowerCase()),
        ) ?? [],
      );
    }
  };
  const handleConfirm = () => {
    if (selectedBrand) {
      setFieldValue("brand_id", selectedBrand.id);
      setIsConfirmed(true);
      setModalIsOpen(false);
    }
  };

  return (
    <div className="mb-0.5">
      <div className="flex gap-2.5">
        <div
          className={`bg-white border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit ${titleCustomClass}`}
        >
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            Brand Name
            {isRequired && "*"}:
          </span>
        </div>
        <div className="w-full">
          <div
            className={`flex items-center justify-between w-full border border-surface-inside bg-white rounded-lg transition-all overflow-hidden ${!!error && "!border-red"}`}
          >
            <div className="text-md font-medium leading-5.25 text-text-black p-3.75">
              {isConfirmed && selectedBrand?.name_en}
            </div>
            <button
              type="button"
              className="flex gap-1 bg-primary-light text-white font-medium text-sm leading-5.25 p-3.75"
              onClick={() => setModalIsOpen(true)}
            >
              <EditTwoIcon />
              <span>Edit</span>
            </button>
          </div>
          <div className="min-h-6">
            <span className="text-red text-sm">{!!error && error}</span>
          </div>
        </div>
      </div>
      <ModalLayout
        isOpen={modalIsOpen}
        onClose={() => {
          setModalIsOpen(false);
          setSelectedBrand(
            brands.find((b) => b.id == getFieldProps("brand_id").value),
          );
        }}
        title="Select product brand:"
        bg="bg-white"
      >
        <div className="grid gap-5 w-140.75">
          <SearchInput
            placeholderTitle="search Brand"
            setSearchValue={(value) => handleSearch(value)}
            customClass="w-full bg-gray-95!"
          />
          {/* Brands Items  */}
          <div className="flex flex-col gap-3 items-start justify-center h-52.75 overflow-scroll hide-scrollbar">
            {isLoading && <div>loading...</div>}
            {!isLoading && !filteredBrands?.length && <div>no data found</div>}
            {!!filteredBrands?.length &&
              filteredBrands.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  className={`flex items-center justify-center gap-1 py-1.25 px-2.5 font-medium text-md leading-5.25 rounded-sm transition-all
                     ${selectedBrand?.id == brand.id ? "bg-primary-primary text-white" : "text-primary-primary hover:text-primary-dark"}`}
                  onClick={() => setSelectedBrand(brand)}
                >
                  <RecordCircleIcon />
                  <span> {brand.name_en}</span>
                </button>
              ))}
          </div>
          <ActionBtn onclick={() => handleConfirm()} title="confirm" />
        </div>
      </ModalLayout>
    </div>
  );
};

export default ChooseBrandInput;
