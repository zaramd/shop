import { Form, Formik } from "formik";
import type { CreateProductStepBasicInformationInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { CreateProductStepBasicInformationValidationSchema } from "../../../../services/schemas/ValidationSchema";
import Btn from "../../../formComponent/btn/Btn";
import ArrowSquareRightIcon from "../../../icons/ArrowSquareRightIcon";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";
import { LabeledInput } from "../../../formComponent/input/LabeledInput";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import LabeledTextAreaInput from "../../../formComponent/input/LabeledTextAreaInput";
import ChooseBrandInput from "./ChooseBrandInput";

const BasicInformationForm = () => {
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const productBasicInformation = productState.productPageValues[2];
  const currrentStep = productState.currentStep;

  const goLastStep = () => {
    dispatch(saveCurrentStep(currrentStep - 1));
  };

  const handleSubmit = (data: CreateProductStepBasicInformationInterface) => {
    dispatch(
      setProductPageValues({
        step: 2,
        productPageValues: {
          ...data,
          isCompleted: true,
          name_fa: data.name_en,
        },
      }),
    );
    dispatch(saveCurrentStep(currrentStep + 1));
  };

  return (
    <>
      {/* Title Part  */}
      <div className="gird gap-2.5">
        <h3 className="font-medium text-sm leading-5.25 text-text-black">
          Basic Information:
        </h3>
      </div>
      {/* Form Part  */}
      <Formik<CreateProductStepBasicInformationInterface>
        initialValues={{
          isCompleted: false,
          name_fa: productBasicInformation?.name_fa ?? "test",
          name_en: productBasicInformation?.name_en ?? "",
          slug: productBasicInformation?.slug ?? "",
          brand_id: productBasicInformation?.brand_id ?? 0,
          summary: productBasicInformation?.summary ?? "",
          review: productBasicInformation?.review ?? "",
        }}
        validationSchema={CreateProductStepBasicInformationValidationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({ errors, touched }) => (
          <Form className="flex flex-col justify-start w-full flex-1">
            <LabeledInput
              title=" Name"
              name="name_en"
              placeHolder="For Example: ram"
              isRequired={true}
              error={
                errors.name_en && touched.name_en ? errors.name_en : undefined
              }
              titleCustomClass="min-w-[175px]!"
            />
            <LabeledInput
              title=" slug"
              name="slug"
              placeHolder="For Example: laptop"
              isRequired={true}
              error={errors.slug && touched.slug ? errors.slug : undefined}
              titleCustomClass="min-w-[175px]!"
            />
            <ChooseBrandInput
              error={errors.slug && touched.slug ? errors.slug : undefined}
              isRequired={true}
              titleCustomClass="min-w-[175px]!"
              defaultValue={productBasicInformation?.brand_id}
            />
            <LabeledTextAreaInput
              title="summary"
              name="summary"
              placeHolder="For Example: laptop"
              isRequired={true}
              error={
                errors.summary && touched.summary ? errors.summary : undefined
              }
              titleCustomClass="min-w-[175px]!"
            />
            <LabeledTextAreaInput
              title="review"
              name="review"
              placeHolder="For Example: laptop"
              isRequired={true}
              error={
                errors.review && touched.review ? errors.review : undefined
              }
              titleCustomClass="min-w-[175px]!"
            />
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
    </>
  );
};

export default BasicInformationForm;
