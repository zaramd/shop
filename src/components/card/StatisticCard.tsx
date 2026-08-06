const StatisticCard = ({ titel, value }: { titel: string; value: string }) => {
  return (
    <div className="grid items-center bg-white rounded-md py-2.5 px-6 w-51.25 h-20 ">
      <span className="flex items-center font-normal text-sm leading-[100%] text-text-blackblack border-b-2 border-border-gray pb-2">
        {titel}
      </span>
      <span className="flex justify-end items-center text-main-secondary text-sm font-normal leading-[100%]">
        {value}
      </span>
    </div>
  );
};

export default StatisticCard;
