import SearchNormalIcon from "../icons/SearchNormalIcon";

interface PropsInterface {
  customClass?: string;
  placeholderTitle: string;
}

const SearchInput = ({ customClass, placeholderTitle }: PropsInterface) => {
  return (
    <div
      className={`flex gap-2 items-center px-2.5 py-2.5 bg-white rounded-lg ${customClass}`}
    >
      <span className="text-text-black">
        <SearchNormalIcon />
      </span>
      <input
        type="text"
        placeholder={placeholderTitle}
        className="w-full border-none placeholder-gray-80"
      />
    </div>
  );
};

export default SearchInput;
