import React, { type ReactNode } from "react";

interface PropsInterface {
  headerItems: string[];
  isLoading: boolean;
  children: ReactNode;
  notExistBodyTitle: string;
  noDataExist: boolean;
}
const TableLayout = ({
  headerItems = [],
  isLoading,
  children,
  notExistBodyTitle,
  noDataExist,
}: PropsInterface) => {
  const gridColsCount = headerItems.length;
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between w-full rounded-lg border border-primary-dark ">
        <span className="w-4.75 mx-2"></span>
        <div
          style={{
            gridTemplateColumns: `repeat(${gridColsCount}, minmax(0, 1fr))`,
          }}
          className={`w-full grid py-2.5 px-3.5 gap-5 items-center justify-around`}
        >
          {headerItems.map((item, index) => (
            <span
              key={index}
              className="font-medium text-sm leading-5.25 justify-items-start"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="inner-shadow-bottom">
        <div className="flex flex-col items-start gap-2.5 h-[calc(86vh-230px)] overflow-y-scroll hide-scrollbar">
          {isLoading && (
            <div className="grid items-center justify-center w-full h-full">
              <span className="font-medium text-sm leading-5.25 p-10 bg-surface-inside rounded-lg text-gray-80">
                Loading.....
              </span>
            </div>
          )}

          {noDataExist && !isLoading ? (
            <div className="grid items-center justify-center w-full h-full">
              <span className="font-medium text-sm leading-5.25 p-10 bg-surface-inside rounded-lg text-gray-80">
                {notExistBodyTitle}!
              </span>
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    </div>
  );
};

export default TableLayout;
