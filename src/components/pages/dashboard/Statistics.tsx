import LastSalesIcon from "../../icons/LastSalesIcon";
import RedirectBtn from "../../formComponent/btn/RedirectBtn";
import StatisticCard from "../../card/StatisticCard";
import MainCard from "../../card/MainCard";
import { useStatistics } from "../../../services/query/dashboard/DashboardQuery";

const Statistics = () => {
  const { data, isLoading } = useStatistics();

  return (
    <div className="grid">
      <div className="flex justify-between items-center py-1.5">
        <div className="flex gap-1 items-center text-primary-light">
          <LastSalesIcon />
          <span className="font-medium text-lg leading-6">Statistics:</span>
        </div>
        {/* TODO: to where? */}
        <RedirectBtn to="/sales" />
      </div>
      <MainCard>
        {isLoading ? (
          <div>loading...</div>
        ) : (
          <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-5 ">
            <StatisticCard titel="Today's Visits" value={data?.today_visits} />
            <StatisticCard
              titel="Monthly Visits"
              value={data?.this_month_visits}
            />
            <StatisticCard titel="Total Visits" value={data?.total_visits} />
            <StatisticCard titel="Today's Sales" value={data?.today_orders} />
            <StatisticCard titel="Total Sales" value={data?.total_orders} />
            <StatisticCard titel="Total Users" value={data?.total_users} />
            <StatisticCard
              titel="Total Products"
              value={data?.total_products}
            />
            <StatisticCard titel="Total Blog Posts" value={data?.total_blogs} />
          </div>
        )}
      </MainCard>
    </div>
  );
};

export default Statistics;
