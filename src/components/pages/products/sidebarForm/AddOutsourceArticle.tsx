import { Form, Formik } from "formik";
import type { OutsourceSidebarInterface } from "../../../../services/interface/ProductInterface";
import { CreateProductStepSidebarOutsourceValidationSchema } from "../../../../services/schemas/ValidationSchema";
import { LabeledInput } from "../../../formComponent/input/LabeledInput";
import LabeledTextAreaInput from "../../../formComponent/input/LabeledTextAreaInput";
import { UploadInput } from "../../../formComponent/input/UploadInput";
import ImportIcon from "../../../icons/ImportIcon";
import Btn from "../../../formComponent/btn/Btn";
import GrayActionBtn from "../../../formComponent/btn/GrayActionBtn";
import { useAddSidebarModal } from "../../../../services/context/product/AddSidebarModalContext";

const AddOutsourceArticle = () => {
  const {
    closeAddArticleModal,
    addOutsourceBlog,
    selectedSidebar,
    editSelectedSidebar,
  } = useAddSidebarModal();
  const outsourceSidebar = selectedSidebar as OutsourceSidebarInterface | null;

  const handleAdd = (data: OutsourceSidebarInterface) => {
    if (outsourceSidebar) {
      editSelectedSidebar(data);
    } else {
      addOutsourceBlog(data);
    }
  };
  return (
    <Formik<OutsourceSidebarInterface>
      initialValues={{
        id: outsourceSidebar?.id ?? Date.now(),
        type: "BLOG",
        title: outsourceSidebar?.title || "",
        summary: outsourceSidebar?.summary || "",
        link: outsourceSidebar?.link || "",
        poster_id: outsourceSidebar?.poster_id || 0,
        status: "ACTIVE",
        priority: outsourceSidebar?.priority || 0,
        source: "OUTSOURCE",
        poster: outsourceSidebar?.poster || null,
      }}
      validationSchema={CreateProductStepSidebarOutsourceValidationSchema}
      onSubmit={(values) => handleAdd(values)}
    >
      {({ errors, touched }) => (
        <Form className="flex flex-col gap-2.5 w-full flex-1">
          <LabeledInput
            title="title"
            placeHolder="Enter title"
            name="title"
            bg="bg-surface-inside"
            error={!!errors.title && !!touched.title ? errors.title : undefined}
            titleCustomClass="min-w-[134px]"
          />
          <LabeledTextAreaInput
            name="summary"
            placeHolder="Enter summary"
            title="summary"
            bg="bg-surface-inside"
            error={
              !!errors.summary && !!touched.summary ? errors.summary : undefined
            }
            titleCustomClass="min-w-[134px]"
          />
          <LabeledInput
            title="link"
            placeHolder="Enter link"
            name="link"
            bg="bg-surface-inside"
            error={!!errors.link && !!touched.link ? errors.link : undefined}
            titleCustomClass="min-w-[134px]"
          />
          <div className="flex gap-2.5">
            <div className="min-w-33.5 bg-surface-inside border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit text-left">
              <span className="whitespace-nowrap font-medium text-md leading-5.25">
                cover Image*:
              </span>
            </div>
            <UploadInput
              btnIcon={<ImportIcon />}
              btnTitle="upload Image"
              name="poster_id"
              fileInputName="poster"
              path="/"
              error={
                !!errors.poster_id && !!touched.poster_id
                  ? errors.poster_id
                  : undefined
              }
            />
          </div>
          <div className="flex items-center justify-end gap-5">
            <Btn title="Add" />
            <GrayActionBtn title="cancel" onclick={closeAddArticleModal} />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default AddOutsourceArticle;
