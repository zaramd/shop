import { useState } from "react";
import RadioInput from "../../../formComponent/input/RadioInput";
import ModalLayout from "../../../modal/ModalLayout";
import AddInsourceArticle from "./AddInsourceArticle";
import AddOutsourceArticle from "./AddOutsourceArticle";
import { useAddSidebarModal } from "../../../../services/context/product/AddSidebarModalContext";

type ArticleType = "INSOURCE" | "OUTSOURCE";
const AddArticleModal = () => {
  const { showAddArticleModal, closeAddArticleModal, selectedSidebar } =
    useAddSidebarModal();
  const radioData: { value: ArticleType; title: string }[] = [
    {
      value: "INSOURCE",
      title: "Selected articles from the site",
    },
    {
      value: "OUTSOURCE",
      title: "Select from external link",
    },
  ];
  const [articleType, setArticleType] = useState<string>(
    selectedSidebar?.source ?? "INSOURCE",
  );

  return (
    <ModalLayout
      isOpen={showAddArticleModal}
      onClose={closeAddArticleModal}
      title="Add Article"
      bg="bg-white"
    >
      <div className="w-200 grid gap-5">
        <RadioInput
          data={radioData}
          name="articleType"
          handleOnChange={(data) => setArticleType(data)}
          defaultValue={articleType}
        />
        {articleType == "INSOURCE" && <AddInsourceArticle />}
        {articleType == "OUTSOURCE" && <AddOutsourceArticle />}
      </div>
    </ModalLayout>
  );
};

export default AddArticleModal;
