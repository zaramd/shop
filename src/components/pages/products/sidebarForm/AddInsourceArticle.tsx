import { useState } from "react";
import SearchInput from "../../../formComponent/input/SearchInput";
import { useBlogData } from "../../../../services/query/data/DataQuery";
import { type BlogSummaryInterface } from "../../../../services/interface/BlogInterface";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import GrayActionBtn from "../../../formComponent/btn/GrayActionBtn";
import { useField } from "formik";
import type {
  InsourceSidebarInterface,
  OutsourceSidebarInterface,
} from "../../../../services/interface/ProductInterface";
interface PropsInterface {
  onCloseModal: () => void;
}
const AddInsourceArticle = ({ onCloseModal }: PropsInterface) => {
  const [field, , helpers] =
    useField<
      (Partial<InsourceSidebarInterface> | Partial<OutsourceSidebarInterface>)[]
    >("sidebars");
  const sidebars = field.value;
  const { data } = useBlogData();
  const blogs = data ?? [];
  const [filteredBlogs, setFilteredBlogs] = useState<
    BlogSummaryInterface[] | []
  >([]);
  const [selectedBlog, setSelectedBlog] =
    useState<BlogSummaryInterface | null>();

  const handleSearch = (data: string) => {
    if (!data) setFilteredBlogs([]);
    else
      setFilteredBlogs(
        blogs.filter((blog) =>
          blog.name.toLowerCase().includes(data.toLowerCase()),
        ),
      );
  };

  const addBlog = () => {
    if (!selectedBlog) return;
    const priority = (sidebars.length + 1) * 100;
    const updated = sidebars.filter((sidebar) => {
      if (sidebar.type === "VIDEO" || sidebar.source === "OUTSOURCE") {
        return true;
      }
      if (sidebar.type == "BLOG" && "item" in sidebar) {
        return sidebar.item?.id !== selectedBlog.id;
      }
      return true;
    });

    helpers.setValue([
      ...updated,
      {
        item: selectedBlog,
        type: "BLOG",
        status: "ACTIVE",
        priority,
        source: "INSOURCE",
      },
    ]);
    onCloseModal();
  };

  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="font-normal text-sm leading-5.25 text-left text-primary-primary ">
        You can select only one article.
      </h3>
      <SearchInput
        placeholderTitle="search blogs"
        customClass="bg-surface-inside! w-full"
        setSearchValue={(data) => handleSearch(data)}
      />
      <div className="h-120 flex flex-col content-start gap-2.5 overflow-y-scroll hide-scrollbar">
        {filteredBlogs.map((blog) => {
          const isSelected = blog.id === selectedBlog?.id;
          return (
            <button
              type="button"
              key={blog.id}
              className={`w-full py-2.5 px-3.75 rounded-lg transition-all hover:bg-gray-80 disabled:cursor-not-allowed! 
            ${isSelected ? "bg-primary-light text-white hover:bg-primary-primary" : "bg-gray-95 text-text-black"}`}
              onClick={() => setSelectedBlog(blog)}
            >
              <span className="font-normal text-sm leading-5.25">
                {blog.name}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex items-center justify-end gap-5">
        <ActionBtn
          title="Add"
          disabled={!selectedBlog}
          onclick={() => addBlog()}
        />
        <GrayActionBtn title="cancel" onclick={onCloseModal} />
      </div>
    </div>
  );
};

export default AddInsourceArticle;
