import { Form, Formik } from "formik";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import ArchiveBookIcon from "../../../icons/ArchiveBookIcon";
import type { CreateProductStepSidebarInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import { CreateProductStepSidebarValidationSchema } from "../../../../services/schemas/ValidationSchema";
import SidebarItems from "./SidebarItems";
import { useAddSidebarModal } from "../../../../services/context/product/AddSidebarModalContext";
import { VideoPlayIcon } from "../../../icons/VideoPlayIcon";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";
import Btn from "../../../formComponent/btn/Btn";
import ArrowSquareRightIcon from "../../../icons/ArrowSquareRightIcon";

const SidebarForm = () => {
  const sidebarStep = 8;
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currentStep = productState.currentStep;
  const defaultValues = productState.productPageValues[sidebarStep];
  const { openAddArticleModal, openAddVideoModal, sidebarItems } =
    useAddSidebarModal();

  const handleSubmit = () => {
    dispatch(
      setProductPageValues({
        step: sidebarStep,
        productPageValues: {
          sidebars: sidebarItems,
          isCompleted: true,
        },
      }),
    );
    dispatch(saveCurrentStep(currentStep + 1));
  };
  const goLastStep = () => {
    dispatch(saveCurrentStep(currentStep - 1));
  };
  
  return (
    <div className="flex flex-col gap-5 flex-1">
      <h1 className="font-medium text-sm leading-5.25 text-text-black">
        Product page sidebar:
      </h1>
      <div className="flex gap-5 items-center">
        <ActionBtn
          title="Add Article"
          icon={<ArchiveBookIcon />}
          onclick={() => openAddArticleModal()}
        />
        <ActionBtn
          title="Add Video"
          icon={<VideoPlayIcon />}
          onclick={() => openAddVideoModal()}
        />
      </div>
      <Formik<CreateProductStepSidebarInterface>
        initialValues={{
          isCompleted: defaultValues?.isCompleted ?? false,
          sidebars: defaultValues?.sidebars ?? [],
        }}
        validationSchema={CreateProductStepSidebarValidationSchema}
        onSubmit={() => handleSubmit()}
      >
        {() => (
          <Form className="flex flex-col gap-2.5 w-full flex-1">
            <SidebarItems />
            <div className="flex justify-between mt-auto">
              <button
                onClick={() => goLastStep()}
                type="button"
                className="rounded-sm p-2.5 bg-white text-text-black transition-all hover:bg-primary-light hover:text-white flex justify-center items-center gap-2.5"
              >
                <ArrowSquareLeftIcon />
                <span className="font-medium text-md leading-6 ">
                  last step
                </span>
              </button>
              <Btn
                isLoading={false}
                title="next step"
                icon={<ArrowSquareRightIcon />}
              />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default SidebarForm;
