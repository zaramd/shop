import { useState } from "react";
import SearchNormalIcon from "../../icons/SearchNormalIcon";
import ActionBtn from "../btn/ActionBtn";

interface PropsInterface {
  customClass?: string;
  placeholderTitle: string;
  setSearchValue: (value: string) => void;
}

const SearchInputWithBtn = ({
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
        <span className="text-text-black">
          <SearchNormalIcon />
        </span>
        <input
          type="text"
          value={search}
          placeholder={placeholderTitle}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border-none placeholder-gray-80"
        />
      </div>
      <ActionBtn
        isDark={true}
        title="search"
        onclick={() => setSearchValue(search)}
      />
    </div>
  );
};

export default SearchInputWithBtn;
