import LastSalesIcon from "../../icons/LastSalesIcon";
import RedirectBtn from "../../btn/RedirectBtn";
import StatisticCard from "../../card/StatisticCard";

const Statistics = () => {
  return (
    <div className="grid">
      <div className="flex justify-between items-center py-1.5">
        <div className="flex gap-1 items-center text-primary-light">
          <LastSalesIcon />
          <span className="font-medium text-lg leading-6">Statistics:</span>
        </div>
        <RedirectBtn to="/sales" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-5 bg-surface-inside py-5 px-2.5 rounded-lg">
        <StatisticCard titel="Today's Visits" value="1300" />
        <StatisticCard titel="Monthly Visits" value="1300" />
        <StatisticCard titel="Total Visits" value="1300" />
        <StatisticCard titel="Today's Sales" value="1300" />
        <StatisticCard titel="Total Sales" value="1300" />
        <StatisticCard titel="Total Users" value="1300" />
        <StatisticCard titel="Total Products" value="1300" />
        <StatisticCard titel="Total Blog Posts" value="1300" />
        <StatisticCard titel="Total Blog Posts" value="1300" />
        <StatisticCard titel="Total Blog Posts" value="1300" />
      </div>
    </div>
  );
};

export default Statistics;
