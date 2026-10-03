interface PropsInterface {
  data: {
    value: string;
    title: string;
  }[];
  defaultValue?: string;
  name: string;
  handleOnChange: (data: string) => void;
}
const RadioInput = ({
  data,
  name,
  defaultValue,
  handleOnChange,
}: PropsInterface) => {
  return (
    <div className="w-full flex gap-4 items-center">
      {data.map((d, index) => (
        <label
          key={index}
          className={`flex gap-1.5 items-center text-gray-60 transition-all cursor-pointer 
            ${defaultValue == d.value && "text-text-black!"}`}
        >
          <input
            type="radio"
            value={d.value}
            checked={defaultValue == d.value}
            name={name}
            className="appearance-none border-[1.5px] border-primary-primary rounded-full accent-primary-light w-4.5 h-4.5 
                 relative checked:before:content-[''] checked:before:absolute checked:before:top-1/2 checked:before:left-1/2 checked:before:-translate-x-1/2 
                 checked:before:-translate-y-1/2 checked:before:w-3
                 checked:before:h-3 checked:before:bg-primary-primary checked:before:rounded-full"
            onChange={(e) => handleOnChange(e.target.value)}
          />
          <span className="font-medium text-md leading-6">{d.title}</span>
        </label>
      ))}
    </div>
  );
};

export default RadioInput;
