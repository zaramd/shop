import { Form, Formik } from "formik";
import type { CreateProductStepColorInterface } from "../../../../services/interface/ProductInterface";
import { CreateProductStepColorsValidationSchema } from "../../../../services/schemas/ValidationSchema";
import ChooseColors from "./ChooseColors";
import { useColorData } from "../../../../services/query/data/DataQuery";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";
import Btn from "../../../formComponent/btn/Btn";
import ArrowSquareRightIcon from "../../../icons/ArrowSquareRightIcon";
import SelectedColorForm from "./SelectedColorForm";

const ColorForm = () => {
  const ColorStep = 5;
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currentStep = productState.currentStep;
  const defaultValues = productState.productPageValues[ColorStep];
  const { data, isLoading } = useColorData();
  const colors = data ?? [];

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
          <div className="grid grid-cols-2">
            {/* Color Part*/}
            <div className="flex flex-col gap-5 pr-5 border-r-2 border-gray-80 h-[68vh] overflow-y-scroll hide-scrollbar">
              {/* Title Part  */}
              <div className="gird gap-2.5">
                <h3 className="font-medium text-sm leading-5.25 text-text-black">
                  Select Color:
                </h3>
                <span className="font-normal text-sm leading-5.25 text-gray-40">
                  (Select all colors for your product.)
                </span>
              </div>
              <ChooseColors colors={colors} isLoading={isLoading} />
            </div>
            {/* selected color Part*/}
            <div className="flex flex-col gap-5 pl-5 h-[68vh] overflow-y-scroll hide-scrollbar">
              {/* Title Part  */}
              <div className="gird gap-2.5">
                <h3 className="font-medium text-sm leading-5.25 text-text-black">
                  Add Color:
                </h3>
                <span className="font-normal text-sm leading-5.25 text-gray-40">
                  (Upload the image corresponding to each color, then select the
                  default and main product image.)
                </span>
              </div>
              <SelectedColorForm />
            </div>
          </div>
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
