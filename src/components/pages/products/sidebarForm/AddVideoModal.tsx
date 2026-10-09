import ModalLayout from "../../../modal/ModalLayout";
import { useAddSidebarModal } from "../../../../services/context/product/AddSidebarModalContext";
import { Form, Formik } from "formik";
import { CreateProductStepSidebarAddVideoValidationSchema } from "../../../../services/schemas/ValidationSchema";
import {
  type InsourceSidebarInterface,
  type OutsourceSidebarInterface,
} from "../../../../services/interface/ProductInterface";
import { LabeledInput } from "../../../formComponent/input/LabeledInput";
import Btn from "../../../formComponent/btn/Btn";
import GrayActionBtn from "../../../formComponent/btn/GrayActionBtn";
import AddVideoFields from "./AddVideoFields";

const AddVideoModal = () => {
  const {
    showAddVideoModal,
    closeAddVideoModal,
    addvideo,
    editSelectedSidebar,
    selectedSidebar,
  } = useAddSidebarModal();
  const selectedVideo = selectedSidebar as InsourceSidebarInterface &
    OutsourceSidebarInterface;
  const handleAdd = (
    data: InsourceSidebarInterface & OutsourceSidebarInterface,
  ) => {
    if (selectedSidebar) {
      const updated: InsourceSidebarInterface | OutsourceSidebarInterface =
        data.source === "INSOURCE"
          ? {
              id: data.id,
              item_id: data.file.id,
              priority: data.priority,
              source: data.source,
              title: data.title,
              type: data.type,
              status: data.status,
              file: data.file,
              link: data.file?.file ?? "",
            }
          : {
              id: data.id,
              priority: data.priority,
              source: data.source,
              title: data.title,
              type: data.type,
              status: data.status,
              poster: data.poster,
              poster_id: data.poster_id,
              summary: data.summary,
              link: data.link,
            };

      editSelectedSidebar(updated);
    } else addvideo(data);
  };
  return (
    <ModalLayout
      isOpen={showAddVideoModal}
      onClose={closeAddVideoModal}
      title="Add Video"
      bg="bg-white"
    >
      <div className="w-200 grid gap-5">
        <Formik<InsourceSidebarInterface & OutsourceSidebarInterface>
          initialValues={{
            id: selectedVideo?.id ?? Date.now(),
            source: selectedVideo?.source ?? "OUTSOURCE",
            title: selectedVideo?.title ?? "",
            item_id:0,
            link: selectedVideo?.link ?? "",
            type: "VIDEO",
            status: "ACTIVE",
            priority: selectedVideo?.priority ?? 0,
            poster_id: selectedVideo?.poster_id ?? null,
            poster: selectedVideo?.poster ?? null,
            summary: "",
            file: selectedVideo?.file ?? null,
          }}
          validationSchema={CreateProductStepSidebarAddVideoValidationSchema}
          onSubmit={(values) => handleAdd(values)}
        >
          {({ errors, touched }) => (
            <Form className="flex flex-col gap-2.5 w-full flex-1">
              <LabeledInput
                name="title"
                title="title"
                placeHolder="Enter Title"
                isRequired={true}
                bg="bg-surface-inside"
                error={
                  !!errors.title && !!touched.title ? errors.title : undefined
                }
              />
              <AddVideoFields />

              <div className="flex items-center justify-end gap-5">
                <Btn title="Add" />
                <GrayActionBtn title="cancel" onclick={closeAddVideoModal} />
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </ModalLayout>
  );
};

export default AddVideoModal;
