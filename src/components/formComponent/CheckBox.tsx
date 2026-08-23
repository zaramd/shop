import React, { useState, type ReactNode } from "react";

interface PropsInterface {
  handleIsSelected: (isSelected: boolean) => void;
  isSelectedDefaultValue?: boolean;
  children: ReactNode;
}

const CheckBox = ({
  handleIsSelected,
  isSelectedDefaultValue = false,
  children,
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

      <div className="flex items-center justify-center w-4.75 h-4.75 border-0 bg-surface-inside mx-2 rounded-xs">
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
