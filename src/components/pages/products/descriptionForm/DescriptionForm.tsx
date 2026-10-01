import { Form, Formik } from "formik";
import TextEditor from "../../../formComponent/textEditor/TextEditor";
import type { CreateProductStepDescriptionInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { CreateProductStepReviewValidationSchema } from "../../../../services/schemas/ValidationSchema";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";
import Btn from "../../../formComponent/btn/Btn";
import ArrowSquareRightIcon from "../../../icons/ArrowSquareRightIcon";

const DescriptionForm = () => {
  const descriptionStep = 7;
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currentStep = productState.currentStep;
  const defaultValues = productState.productPageValues[descriptionStep];

  const handleSubmit = (data: CreateProductStepDescriptionInterface) => {
    dispatch(
      setProductPageValues({
        step: descriptionStep,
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
    <div className="flex flex-col gap-5 w-full flex-1">
      <h3 className="font-medium text-sm leading-5.25 text-text-black">
        Product Description and Brief Overview:
      </h3>

      <Formik<CreateProductStepDescriptionInterface>
        initialValues={{
          isCompleted: defaultValues?.isCompleted ?? false,
          review: defaultValues?.review ?? "",
        }}
        validationSchema={CreateProductStepReviewValidationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {() => (
          <Form className="flex flex-col gap-5 w-full flex-1">
            <TextEditor name="review" />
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
              <Btn title="next step" icon={<ArrowSquareRightIcon />} />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default DescriptionForm;
