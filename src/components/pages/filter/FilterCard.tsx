import type { ReactNode } from "react";
import MainCard from "../../card/MainCard";
import FilterIcon from "../../icons/FilterIcon";
import PageTitle from "../PageTitle";

interface PropsInterface {
  children: ReactNode;
}

const FilterCard = ({ children }: PropsInterface) => {
  return (
    <div className="col-span-2 inner-shadow-bottom">
      <MainCard
        customClass="flex-col gap-3.75 justify-start items-start 
    h-[calc(86vh-130px)] overflow-y-scroll hide-scrollbar"
      >
        <PageTitle icon={<FilterIcon />} title="Filter by" />
        {children}
      </MainCard>
    </div>
  );
};

export default FilterCard;
