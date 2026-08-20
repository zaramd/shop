import Statistics from "../../components/pages/dashboard/Statistics";
import SalesChart from "../../components/pages/dashboard/SalesChart";
import LastSales from "../../components/pages/dashboard/LastSales";
import Notifications from "../../components/pages/dashboard/Notifications";
import LastComments from "../../components/pages/dashboard/LastComments";

const Dashboard = () => {
//  TODO  NOT implemented completely
  return (
    <section className="grid gap-5">
      {/* Last Sales Part  */}
      <Statistics />
      {/* Second Part : chart and last sales */}
      <div className="grid items-start gap-5 grid-cols-3">
        <SalesChart />
        <LastSales />
      </div>
      {/* Third Part : Notifications and Comments  */}
      <div className="grid items-start gap-5 grid-cols-3">
        <Notifications />
        <LastComments />
      </div>
    </section>
  );
};

export default Dashboard;
