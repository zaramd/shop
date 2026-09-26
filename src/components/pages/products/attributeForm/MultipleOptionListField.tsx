import type { AttributeOptionsInterface } from "../../../../services/interface/AttributeInterface";
import { useField } from "formik";
import MainCard from "../../../card/MainCard";
import SearchInput from "../../../formComponent/input/SearchInput";
import { useState } from "react";
import CloseCircleIcon from "../../../icons/CloseCircleIcon";

interface PropsInterface {
  options: AttributeOptionsInterface[];
  name: string;
}
const MultipleOptionListField = ({ options, name }: PropsInterface) => {
  const [field, , helpers] = useField(name);
  const [filteredOptions, setFilteredOptions] =
    useState<AttributeOptionsInterface[]>(options);
  const selectedOptions = options.filter((option) =>
    field.value.some((id: number) => id == option.id),
  );

  const handleSearch = (value: string) => {
    if (!value) setFilteredOptions(options);
    setFilteredOptions(
      options.filter((option) =>
        option.name_en.toLowerCase().includes(value.toLowerCase()),
      ),
    );
  };
  const addOption = (optionId: number) => {
    const updated = field.value.filter((option: number) => option !== optionId);
    helpers.setValue([...updated, optionId]);
  };
  const removeOption = (optionId: number) => {
    const updated = field.value.filter((option: number) => option !== optionId);
    helpers.setValue(updated);
  };
  return (
    <div className="grid grid-cols-2 gap-5">
      <MainCard customClass="items-start">
        <div className="flex flex-col gap-5 items-start w-full">
          <SearchInput
            placeholderTitle="search"
            customClass="w-full"
            setSearchValue={(value) => handleSearch(value)}
          />
          <div className="flex flex-col gap-5 items-start w-full max-h-87.5">
            {filteredOptions.map((option) => {
              const isSelected = field.value.includes(option.id);

              return (
                <button
                  type="button"
                  key={option.id}
                  onClick={() => addOption(option.id)}
                  disabled={isSelected}
                  className={`w-full py-2.5 px-3.75 rounded-lg transition-all hover:bg-gray-95 ${isSelected ? "bg-primary-light text-white hover:bg-primary-primary" : "bg-white text-text-black"}`}
                >
                  <span className="font-normal text-sm leading-5.25">
                    {option.name_en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </MainCard>
      <MainCard>
        <div className="flex flex-col gap-5 items-start justify-items-start  w-full h-87.5">
          {selectedOptions.map((option) => {
            return (
              <div
                key={option.id}
                className={`flex items-center justify-between w-full py-2.5 px-3.75 rounded-lg transition-all hover:bg-gray-95 bg-white text-text-black`}
              >
                <span className="font-normal text-sm leading-5.25">
                  {option.name_en}
                </span>
                <button type="button" onClick={() => removeOption(option.id)}>
                  <span className="text-red">
                    <CloseCircleIcon />
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </MainCard>
    </div>
  );
};

export default MultipleOptionListField;
