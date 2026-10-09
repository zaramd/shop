import { Form, Formik } from "formik";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import CopyIcon from "../../../icons/CopyIcon";
import type { CreateProductStepSettingInterface } from "../../../../services/interface/ProductInterface";
import { CreateProductStepSettingValidationSchema } from "../../../../services/schemas/ValidationSchema";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import {
  getAllValueForPublish,
  resetProductForm,
  saveCurrentStep,
  setIsSubmitted,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";
import Btn from "../../../formComponent/btn/Btn";
import FlashIcon from "../../../icons/FlashIcon";
import RelatedProductModal from "./RelatedProductModal";
import { useEffect, useState } from "react";
import { useCreateProduct } from "../../../../services/query/products/ProductsQuery";
import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import ModalLayout from "../../../modal/ModalLayout";
import ClipboardTick from "../../../icons/ClipboardTick";
import TickCircleIcon from "../../../icons/TickCircleIcon";
import GrayActionBtn from "../../../formComponent/btn/GrayActionBtn";
import { UndoIcon } from "../../../icons/UndoIcon";
import SettingFormFields from "./SettingFormFields";

const SettingForm = () => {
  const settingStep = 9;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const productState = useSelector((state: RootState) => state.product);
  const currentStep = productState.currentStep;
  const defaultValues = productState.productPageValues[settingStep];
  const [showRelatedProductModal, setShowRelatedProductModal] =
    useState<boolean>(false);
  const queryClient = useQueryClient();
  const allVAlue = useSelector(getAllValueForPublish);
  const { mutate, isPending } = useCreateProduct();
  const [showPublishWarningModal, setShowPublishWarningModal] =
    useState<boolean>(false);


  const handleShowPublishWarningModal = (
    data: CreateProductStepSettingInterface,
  ) => {
    setShowPublishWarningModal(true);
    dispatch(
      setProductPageValues({
        step: settingStep,
        productPageValues: {
          ...data,
          isCompleted: true,
        },
      }),
    );
  };
  const publishProduct = () => {
    if (allVAlue)
      mutate(allVAlue, {
        onSuccess: () => {
          dispatch(setIsSubmitted());
          dispatch(resetProductForm());
          setShowPublishWarningModal(false);
          queryClient.invalidateQueries({
            queryKey: ["products"],
          });
          navigate("/products");
        },
      });
  };
  const goLastStep = () => {
    dispatch(saveCurrentStep(currentStep - 1));
  };

  return (
    <div className="flex flex-col gap-5 flex-1">
      {/* Form Part  */}
      <Formik<CreateProductStepSettingInterface>
        initialValues={{
          isCompleted: defaultValues?.isCompleted ?? false,
          product_related_type: defaultValues?.product_related_type ?? "AUTO",
          relative_ids: defaultValues?.relative_ids ?? [],
          relatable: defaultValues?.relatable ?? false,
          blog_related_type: defaultValues?.blog_related_type ?? "AUTO",
          blog_ids: defaultValues?.blog_ids ?? [],
          blog_relatable: defaultValues?.blog_relatable ?? false,
          commentable: defaultValues?.commentable ?? false,
          comment_api: defaultValues?.comment_api ?? "",
          wishlistable: defaultValues?.wishlistable ?? false,
          in_stock_notificationable:
            defaultValues?.in_stock_notificationable ?? false,
          weight: defaultValues?.weight ?? "",
          shipping_type: defaultValues?.shipping_type ?? "MOTOR_DELIVERY",
          point_amount: defaultValues?.point_amount ?? "",
          meta_title: defaultValues?.meta_title ?? "",
          meta_description: defaultValues?.meta_description ?? "",
          meta_keywords: defaultValues?.meta_keywords ?? [],
          canonical: defaultValues?.canonical ?? "",
          status: defaultValues?.status ?? "PUBLISHING",
          publish_at: defaultValues?.publish_at ?? "",
        }}
        validationSchema={CreateProductStepSettingValidationSchema}
        onSubmit={(values) => handleShowPublishWarningModal(values)}
      >
        {({ errors, touched }) => (
          <Form className="flex flex-col gap-5 w-full flex-1">
            <div className="flex flex-col gap-5 w-full h-[71vh] overflow-y-scroll hide-scrollbar">
              <div className="grid gap-5">
                <h1 className="font-medium text-sm leading-5.25 text-text-black">
                  Product related to:
                </h1>
                <div className="flex gap-2">
                  <ActionBtn
                    title="Related Products"
                    icon={<CopyIcon />}
                    onclick={() => setShowRelatedProductModal(true)}
                  />
                </div>
              </div>
              <RelatedProductModal
                showModal={showRelatedProductModal}
                onClose={() => setShowRelatedProductModal(false)}
              />
              <SettingFormFields />

              <div className="min-h-6 text-left">
                <span className="text-red text-sm">
                  {errors.publish_at && touched.publish_at
                    ? errors.publish_at
                    : undefined}
                </span>
              </div>
            </div>

            {/* submit button and last step button  */}
            <div className="grid grid-cols-8 gap-5 mt-auto">
              <button
                onClick={() => goLastStep()}
                type="button"
                className="col-span-2 rounded-sm p-2.5 bg-white text-text-black transition-all hover:bg-primary-light hover:text-white flex justify-center items-center gap-2.5"
              >
                <ArrowSquareLeftIcon />
                <span className="font-medium text-md leading-6 ">
                  last step
                </span>
              </button>
              <div className="col-span-6">
                <Btn
                  isLoading={isPending}
                  title="publish"
                  icon={<FlashIcon />}
                  customClass="w-full"
                />
              </div>
            </div>
          </Form>
        )}
      </Formik>
      {showPublishWarningModal && (
        <ModalLayout
          isOpen={showPublishWarningModal}
          onClose={() => setShowPublishWarningModal(false)}
          bg="bg-white"
        >
          <div className="p-12.5 grid items-center justify-center gap-7.5">
            {/* Title Part  */}
            <div className="flex gap-2 items-center">
              <ClipboardTick />
              <span className="font-medium text-md leading-5.25 text-text-black">
                Should the product be published on the site?
              </span>
            </div>
            {/* Btn part  */}
            <div className="flex items-center justify-center gap-4">
              <ActionBtn
                title="Yes, let it be published"
                icon={<TickCircleIcon />}
                onclick={() => publishProduct}
                isLoading={isPending}
                disabled={isPending}
              />
              <GrayActionBtn
                title="Re-examination"
                icon={<UndoIcon />}
                onclick={() => setShowPublishWarningModal(false)}
              />
            </div>
          </div>
        </ModalLayout>
      )}
    </div>
  );
};

export default SettingForm;
