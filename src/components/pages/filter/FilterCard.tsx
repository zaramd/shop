import type { ReactNode } from "react";
import MainCard from "../../card/MainCard";
import FilterIcon from "../../icons/FilterIcon";
import PageTitle from "../PageTitle";

interface PropsInterface {
  children: ReactNode;
}

const FilterCard = ({ children }: PropsInterface) => {
  return (
    <MainCard customClass="col-span-2 inner-shadow-bottom flex-col gap-3.75 justify-start items-start">
      <PageTitle icon={<FilterIcon />} title="Filter by" />
      {children}
    </MainCard>
  );
};

export default FilterCard;
