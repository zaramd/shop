import { useEffect, useState } from "react";
import type { ColorSummaryInterface } from "../../../../services/interface/ColorInterface";
import SearchInput from "../../../formComponent/input/SearchInput";
import { useField } from "formik";
import type { ColorItemInterface } from "../../../../services/interface/ProductInterface";
import Loading from "../../Loading";
import NoDataFound from "../../NoDataFound";
interface PropsInterface {
  colors: ColorSummaryInterface[];
  isLoading?: boolean;
}
const ChooseColors = ({ colors, isLoading = false }: PropsInterface) => {
  const [field, , helpers] = useField("items");
  const fieldValue: ColorItemInterface[] = field.value ?? [];
  const [filteredColors, setFilteredColors] =
    useState<ColorSummaryInterface[]>(colors);

  useEffect(() => {
    setFilteredColors(colors);
  }, [colors]);

  const handleSearch = (data: string) => {
    if (!data) setFilteredColors(colors);
    setFilteredColors(
      colors.filter((color) =>
        color.name_en.toLowerCase().includes(data.toLowerCase()),
      ),
    );
  };
  const addColor = (color: ColorSummaryInterface) => {
    const colorExist = fieldValue.some(
      (selectedColor) => selectedColor.color_id == color.id,
    );
    let updated = [];
    const is_main = fieldValue.length == 0;

    if (colorExist) {
      updated = fieldValue.filter(
        (selectedColor) => selectedColor.color_id !== color.id,
      );
    } else {
      updated = [
        ...fieldValue,
        {
          color_id: color.id,
          color,
          is_main,
        },
      ];
    }
    helpers.setValue(updated);
  };
  return (
    <>
      <SearchInput
        customClass="w-full"
        placeholderTitle="search color"
        setSearchValue={(value) => handleSearch(value)}
      />
      <div className="flex flex-wrap content-start items-start gap-5 bg-white rounded-lg p-5 flex-1">
        {isLoading && <Loading />}
        {!isLoading && !filteredColors.length && <NoDataFound />}
        {!isLoading &&
          filteredColors.map((color) => {
            const isSelected = fieldValue.some(
              (selectedColor) => selectedColor.color_id == color.id,
            );
            return (
              <button
                type="button"
                key={color.id}
                className={`flex items-center justify-center gap-1.5 border  p-2.5 rounded-lg transition-all ${isSelected ? "bg-gray-95 border-primary-primary" : "bg-white border-gray-80"}`}
                onClick={() => addColor(color)}
              >
                <img
                  src={color.media.icon.file}
                  className={`w-6 h-6 border-2 rounded-lg transition-all ${isSelected ? "border-main-secondary" : "border-surface-inside"}`}
                />
                <span className="font-medium text-md leading-6 tracking-wider text-text-black">
                  {color.name_en}
                </span>
              </button>
            );
          })}
      </div>
    </>
  );
};

export default ChooseColors;
