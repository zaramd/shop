import { Formik } from "formik";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import ArchiveBookIcon from "../../../icons/ArchiveBookIcon";
import type { CreateProductStepSidebarInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import { Form } from "react-router";
import { CreateProductStepSidebarValidationSchema } from "../../../../services/schemas/ValidationSchema";
import { useState } from "react";
import AddArticleModal from "./AddArticleModal";
import SidebarItems from "./SidebarItems";

const SidebarForm = () => {
  const sidebarStep = 8;
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currentStep = productState.currentStep;
  const defaultValues = productState.productPageValues[sidebarStep];
  const [showAddArticleModal, setShowAddArticleModal] =
    useState<boolean>(false);

  const handleSubmit = (data: CreateProductStepSidebarInterface) => {
    console.log(data);
    dispatch(
      setProductPageValues({
        step: sidebarStep,
        productPageValues: {
          ...data,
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
          onclick={() => setShowAddArticleModal(true)}
        />
      </div>
      <div>
        <Formik<CreateProductStepSidebarInterface>
          initialValues={{
            isCompleted: defaultValues?.isCompleted ?? false,
            sidebars: defaultValues?.sidebars ?? [],
          }}
          validationSchema={CreateProductStepSidebarValidationSchema}
          onSubmit={(values) => handleSubmit(values)}
        >
          {() => (
            <Form className="flex flex-col gap-2.5 w-full flex-1">
              <SidebarItems/>
              {showAddArticleModal && (
                <AddArticleModal
                  modalIsOpen={showAddArticleModal}
                  onCloseModal={() => setShowAddArticleModal(false)}
                />
              )}
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default SidebarForm;
