import { useState } from "react";
import RadioInput from "../../../formComponent/input/RadioInput";
import ModalLayout from "../../../modal/ModalLayout";
import AddInsourceArticle from "./AddInsourceArticle";
import AddOutsourceArticle from "./AddOutsourceArticle";

interface PropsInterface {
  modalIsOpen: boolean;
  onCloseModal: () => void;
}
type ArticleType = "insource" | "outsource";
const AddArticleModal = ({ modalIsOpen, onCloseModal }: PropsInterface) => {
  const radioData: { value: ArticleType; title: string }[] = [
    {
      value: "insource",
      title: "Selected articles from the site",
    },
    {
      value: "outsource",
      title: "Select from external link",
    },
  ];
  const [articleType, setArticleType] = useState<string>("insource");

  return (
    <ModalLayout
      isOpen={modalIsOpen}
      onClose={onCloseModal}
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
        {articleType == "insource" && (
          <AddInsourceArticle onCloseModal={onCloseModal} />
        )}
        {articleType == "outsource" && (
          <AddOutsourceArticle onCloseModal={onCloseModal} />
        )}
      </div>
    </ModalLayout>
  );
};

export default AddArticleModal;
