import ChartIcon from "../../icons/ChartIcon";

const SalesChart = () => {
  return (
    <div className="col-span-2">
      <div className="flex gap-1 items-center text-primary-light py-4">
        <ChartIcon />
        <span className="font-medium text-lg leading-6">sales chart:</span>
      </div>
      <div className="w-full h-105.5 bg-surface-inside rounded-lg"></div>
    </div>
  );
};

export default SalesChart;
