import React, { useState, type ReactNode } from "react";
import ActionBtn from "../../formComponent/btn/ActionBtn";
import MoreSquareIcon from "../../icons/MoreSquareIcon";

const TableRowLayout = ({
  gridColsCount,
  children,
}: {
  gridColsCount: number;
  children: ReactNode;
}) => {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <div
      className={`w-full flex items-center justify-between p-px transition-all  ${isSelected && "bg-primary-dark rounded-lg "}`}
    >
      <label className="relative cursor-pointer">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={isSelected}
          onChange={(e) => setIsSelected(e.target.checked)}
        />

        <div className="flex items-center justify-center w-4.75 h-4.75 border-0 bg-surface-inside mx-2 rounded-xs">
          <span
            className={`text-black opacity-0 transition-all ${isSelected && "opacity-100"}`}
          >
            ✓
          </span>
        </div>
      </label>
      <div
        style={{
          gridTemplateColumns: `repeat(${gridColsCount}, minmax(0, 1fr))`,
        }}
        className={`bg-surface-inside rounded-lg w-full grid py-5 px-3.5 gap-5 items-center hover:bg-gray-95`}
      >
        {children}
        {/* TODO */}
        {/* <ActionBtn title="details" isDark={true} icon={<MoreSquareIcon />} /> */}
      </div>
    </div>
  );
};

export default TableRowLayout;
