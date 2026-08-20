import { useOrderChart } from "../../../services/query/dashboard/DashboardQuery";
import MainCard from "../../card/MainCard";
import ChartIcon from "../../icons/ChartIcon";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const SalesChart = () => {
  const { data, isLoading } = useOrderChart();

  const formatLabel = (value: string) => value.replace(/_/g, " ");

  // TODO : implement loading
  // TODO: check chart when es value hat
  return (
    <div className="col-span-2">
      <div className="flex gap-1 items-center text-primary-light py-4">
        <ChartIcon />
        <span className="font-medium text-lg leading-6">sales chart:</span>
      </div>
      <MainCard customClass="w-full h-105.5">
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis />
              <Tooltip
                formatter={(value, name) => [
                  value,
                  formatLabel(name as string),
                ]}
              />
              <Legend formatter={(value) => formatLabel(value)} />
              <Line
                type="monotone"
                dataKey="total_pay"
                stroke="#4FB3BF"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="total_profit"
                stroke="#22c55e"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="total_loss"
                stroke="#ef4444"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </MainCard>
    </div>
  );
};

export default SalesChart;
