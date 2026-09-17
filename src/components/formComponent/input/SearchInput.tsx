import { useState } from "react";
import SearchNormalIcon from "../../icons/SearchNormalIcon";

interface PropsInterface {
  customClass?: string;
  placeholderTitle: string;
  setSearchValue: (value: string) => void;
}

const SearchInput = ({
  customClass,
  placeholderTitle,
  setSearchValue,
}: PropsInterface) => {
  const [search, setSearch] = useState<string>("");

  return (
    <div className="w-full flex gap-2">
      <div
        className={`flex gap-2 items-center px-2.5 py-2.5 bg-white rounded-lg ${customClass}`}
      >
        <input
          type="text"
          value={search}
          placeholder={placeholderTitle}
          onChange={(e) => {
            setSearchValue(e.target.value);
            setSearch(e.target.value);
          }}
          className="w-full border-none placeholder-gray-80"
        />
        <span className="text-text-black">
          <SearchNormalIcon />
        </span>
      </div>
    </div>
  );
};

export default SearchInput;
