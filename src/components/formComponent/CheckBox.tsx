import React, { useState, type ReactNode } from "react";

interface PropsInterface {
  handleIsSelected: (isSelected: boolean) => void;
  isSelectedDefaultValue?: boolean;
  children: ReactNode;
  bg?: string;
}

const CheckBox = ({
  handleIsSelected,
  isSelectedDefaultValue = false,
  children,
  bg = "bg-surface-inside",
}: PropsInterface) => {
  const [isSelected, setIsSelected] = useState(isSelectedDefaultValue);

  const handleIsChecked = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSelected(e.target.checked);
    handleIsSelected(e.target.checked);
  };

  return (
    <label className="relative cursor-pointer flex items-center gap-1">
      <input
        type="checkbox"
        className="peer sr-only"
        checked={isSelected}
        onChange={handleIsChecked}
      />

      <div
        className={`flex items-center justify-center w-4.75 h-4.75 border-0  mx-2 rounded-xs ${bg}`}
      >
        <span
          className={`text-black opacity-0 transition-all ${isSelected && "opacity-100"}`}
        >
          ✓
        </span>
      </div>
      {children}
    </label>
  );
};

export default CheckBox;
