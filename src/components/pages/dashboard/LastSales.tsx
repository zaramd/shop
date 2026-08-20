import LastSalesIcon from "../../icons/LastSalesIcon";
import RedirectBtn from "../../formComponent/btn/RedirectBtn";
import LastSalesCard from "../../card/LastSalesCard";
import { useLatestOrders } from "../../../services/query/dashboard/DashboardQuery";

const LastSales = () => {
  const { data, isLoading } = useLatestOrders();

  return (
    <div className="grid">
      <div className="flex justify-between items-center py-1.5">
        <div className="flex gap-1 items-center text-primary-light">
          <LastSalesIcon />
          <span className="font-medium text-lg leading-6">last sales:</span>
        </div>
        <RedirectBtn to="/sales" />
      </div>
      <div className="grid gap-4 max-h-105.5 overflow-y-scroll hide-scrollbar">
        {/* TODO : implement when order gibt */}
        {isLoading ? (
          <div>Loading</div>
        ) : (
          [...Array(6)].map((_, index) => <LastSalesCard key={index} />)
        )}
      </div>
    </div>
  );
};

export default LastSales;
