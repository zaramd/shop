import { Form, Formik } from "formik";
import type { CreateProductStepColorInterface } from "../../../../services/interface/ProductInterface";
import { CreateProductStepColorsValidationSchema } from "../../../../services/schemas/ValidationSchema";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";
import Btn from "../../../formComponent/btn/Btn";
import ArrowSquareRightIcon from "../../../icons/ArrowSquareRightIcon";
import ColorFormFields from "./ColorFormFields";

const ColorForm = () => {
  const ColorStep = 5;
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currentStep = productState.currentStep;
  const defaultValues = productState.productPageValues[ColorStep];

  const handleSubmit = (data: CreateProductStepColorInterface) => {
    dispatch(
      setProductPageValues({
        step: ColorStep,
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
    <Formik<CreateProductStepColorInterface>
      initialValues={{
        isCompleted: defaultValues?.isCompleted ?? false,
        items: defaultValues?.items ?? [],
        gallery_ids: defaultValues?.gallery_ids ?? [],
      }}
      validationSchema={CreateProductStepColorsValidationSchema}
      onSubmit={(values) => handleSubmit(values)}
    >
      {({ errors }) => (
        <Form className="flex flex-col gap-5 w-full flex-1">
          <ColorFormFields />
          <div className="min-h-6 text-left">
            <span className="text-red text-sm">
              {!!errors.items &&
                typeof errors.items == "string" &&
                errors.items}
            </span>
          </div>
          <div className="flex justify-between mt-auto">
            <button
              onClick={() => goLastStep()}
              type="button"
              className="rounded-sm p-2.5 bg-white text-text-black transition-all hover:bg-primary-light hover:text-white flex justify-center items-center gap-2.5"
            >
              <ArrowSquareLeftIcon />
              <span className="font-medium text-md leading-6 ">last step</span>
            </button>
            <Btn title="next step" icon={<ArrowSquareRightIcon />} />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default ColorForm;
