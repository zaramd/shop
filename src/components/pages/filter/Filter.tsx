import SearchInputWithBtn from "../../formComponent/SearchInputWithBtn";

interface PropsInterface {
  title: string;
  datas: string[];
  
}

const Filter = ({ title, datas }: PropsInterface) => {
  return (
    <div className="w-full grid gap-2.5 p-4 rounded-lg bg-white">
      <h3>{title}:</h3>
      <SearchInputWithBtn
        customClass="!bg-gray-95"
        placeholderTitle={`Search ${title}...`}
      />
      {datas.map((data) => (
        <div key={data} className="flex gap-0.5">
          <input
            type="checkbox"
            className="w-4.75 h-4.75 rounded-xs border border-text-black"
          />
          <span className="font-medium text-sm leading-4.5 text-text-black">
            {data}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Filter;
