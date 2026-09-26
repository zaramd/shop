import { Form, Formik } from "formik";
import type { CreateProductStepGeneralAttributesInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { CreateProductStepFeaturesValidationSchema } from "../../../../services/schemas/ValidationSchema";
import Btn from "../../../formComponent/btn/Btn";
import ArrowSquareRightIcon from "../../../icons/ArrowSquareRightIcon";
import FeatureFormInput from "./FeatureFormInput";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";

const GeneralAttributeForm = () => {
  const generalAttributeStep = 4;
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currentStep = productState.currentStep;
  const defaultFeatureIds =
    productState.productPageValues[generalAttributeStep]?.feature_ids ?? [];

  const handleSubmit = (data: CreateProductStepGeneralAttributesInterface) => {
    dispatch(
      setProductPageValues({
        step: generalAttributeStep,
        productPageValues: {
          feature_ids: data.feature_ids,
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
    <>
      {/* Title Part  */}
      <div className="gird gap-2.5">
        <h3 className="font-medium text-sm leading-5.25 text-text-black">
          Select General Attribute:
        </h3>
        <span className="font-normal text-sm leading-5.25 text-gray-40">
          Specify the required general attributes and select their display
          order.
        </span>
      </div>
      {/* Form Part  */}
      <Formik<CreateProductStepGeneralAttributesInterface>
        initialValues={{
          isCompleted: false,
          feature_ids: defaultFeatureIds,
        }}
        validationSchema={CreateProductStepFeaturesValidationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({ errors, touched }) => (
          <Form className="flex flex-col gap-5 w-full flex-1">
            <FeatureFormInput
              error={errors?.feature_ids && String(errors?.feature_ids)}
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

export default GeneralAttributeForm;
