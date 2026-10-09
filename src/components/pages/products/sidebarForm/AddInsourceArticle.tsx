import { useState } from "react";
import SearchInput from "../../../formComponent/input/SearchInput";
import { useBlogData } from "../../../../services/query/data/DataQuery";
import { type BlogSummaryInterface } from "../../../../services/interface/BlogInterface";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import GrayActionBtn from "../../../formComponent/btn/GrayActionBtn";
import { useAddSidebarModal } from "../../../../services/context/product/AddSidebarModalContext";
import CloseIcon from "../../../icons/CloseIcon";
import type { InsourceSidebarInterface } from "../../../../services/interface/ProductInterface";
import SpinIcon from "../../../icons/SpinIcon";

const AddInsourceArticle = () => {
  const {
    addInsourceBlog,
    closeAddArticleModal,
    selectedSidebar,
    sidebarItems,
    editSelectedSidebar,
  } = useAddSidebarModal();
  const { data, isLoading } = useBlogData();
  const blogs = data ?? [];
  const [filteredBlogs, setFilteredBlogs] = useState<
    BlogSummaryInterface[] | []
  >([]);
  const [selectedBlog, setSelectedBlog] =
    useState<InsourceSidebarInterface | null>(
      selectedSidebar as InsourceSidebarInterface | null,
    );

  const handleSearch = (data: string) => {
    if (!data) setFilteredBlogs([]);
    else
      setFilteredBlogs(
        blogs.filter((blog) =>
          blog.name.toLowerCase().includes(data.toLowerCase()),
        ),
      );
  };
  const handleSelectBlog = (blog: BlogSummaryInterface) => {
    const priority = (sidebarItems.length + 1) * 100;
    setSelectedBlog({
      id: Date.now(),
      item_id:blog.id,
      title: blog.name,
      file: blog.media.main,
      link: blog.slug,
      type: "BLOG",
      status: "ACTIVE",
      priority,
      source: "INSOURCE",
    });
  };
  const addBlog = () => {
    if (!selectedBlog) return;
    if (selectedSidebar) {
      editSelectedSidebar(selectedBlog);
    } else {
      addInsourceBlog(selectedBlog);
    }
  };
  const removeSelectedBlog = () => {
    setSelectedBlog(null);
  };

  return (
    <div className="flex flex-col gap-2.5">
      <h3 className="font-normal text-sm leading-5.25 text-left text-primary-primary ">
        You can select only one article.
      </h3>
      {isLoading ? (
        <div className="text-gray-80">
          <SpinIcon />
        </div>
      ) : (
        <SearchInput
          placeholderTitle="search blogs"
          customClass="bg-surface-inside! w-full"
          setSearchValue={(data) => handleSearch(data)}
        />
      )}

      <div className="h-120 flex flex-col content-start gap-2.5 overflow-y-scroll hide-scrollbar">
        {!selectedBlog &&
          filteredBlogs.map((blog) => {
            return (
              <button
                type="button"
                key={blog.id}
                className="w-full py-2.5 px-3.75 rounded-lg transition-all hover:bg-gray-80 disabled:cursor-not-allowed!  bg-gray-95 text-text-black"
                onClick={() => handleSelectBlog(blog)}
              >
                <span className="font-normal text-sm leading-5.25">
                  {blog.name}
                </span>
              </button>
            );
          })}
        {selectedBlog && (
          <div className="flex items-center justify-start gap-2.5 bg-gray-80 py-1.25 px-2.5 rounded-sm">
            <button onClick={() => removeSelectedBlog()}>
              <CloseIcon />
            </button>
            <span className="font-medium text-sm leading-[140%] text-text-black">
              {selectedBlog.title}
            </span>
          </div>
        )}
      </div>
      <div className="flex items-center justify-end gap-5">
        <ActionBtn
          title="Add"
          disabled={!selectedBlog}
          onclick={() => addBlog()}
        />
        <GrayActionBtn title="cancel" onclick={closeAddArticleModal} />
      </div>
    </div>
  );
};

export default AddInsourceArticle;
