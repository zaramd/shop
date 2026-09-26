import { Form, Formik } from "formik";
import type { CreateProductStepAttributesInterface } from "../../../../services/interface/ProductInterface";
import { CreateProductStepAttributesValidationSchema } from "../../../../services/schemas/ValidationSchema";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";
import Btn from "../../../formComponent/btn/Btn";
import ArrowSquareRightIcon from "../../../icons/ArrowSquareRightIcon";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import Attributes from "./Attributes";
import { useAddAttributeModal } from "../../../../services/context/product/AddAttributeModalContext";

const AttributeForm = () => {
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currrentStep = productState.currentStep;
  const { addedAttributes } = useAddAttributeModal();

  const goLastStep = () => {
    dispatch(saveCurrentStep(currrentStep - 1));
  };
  const handleSubmit = () => {
    dispatch(
      setProductPageValues({
        step: 3,
        productPageValues: {
          attributes: addedAttributes,
          isCompleted: true,
        },
      }),
    );
    dispatch(saveCurrentStep(currrentStep + 1));
  };

  return (
    <Formik<CreateProductStepAttributesInterface>
      initialValues={{
        isCompleted: false,
        attributes: [],
      }}
      validationSchema={CreateProductStepAttributesValidationSchema}
      onSubmit={() => handleSubmit()}
    >
      {({ errors }) => (
        <Form className="flex flex-col gap-5 w-full flex-1">
          <Attributes />
          {errors.attributes && (
            <div className="min-h-6">
              <span className="text-red text-sm">
                {!!errors.attributes && errors.attributes.toString()}
              </span>
            </div>
          )}
          <div className="flex justify-between mt-auto">
            <button
              onClick={() => goLastStep()}
              type="button"
              className="rounded-sm p-2.5 bg-white text-text-black transition-all hover:bg-primary-light hover:text-white flex justify-center items-center gap-2.5"
            >
              <ArrowSquareLeftIcon />
              <span className="font-medium text-md leading-6 ">last step</span>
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
  );
};

export default AttributeForm;
