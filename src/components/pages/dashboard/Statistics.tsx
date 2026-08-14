import LastSalesIcon from "../../icons/LastSalesIcon";
import RedirectBtn from "../../formComponent/btn/RedirectBtn";
import StatisticCard from "../../card/StatisticCard";
import MainCard from "../../card/MainCard";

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
      <MainCard>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 ">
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
      </MainCard>
    </div>
  );
};

export default Statistics;
