import { Form, Formik } from "formik";
import type { CreateProductStepCategoryInterface } from "../../../services/interface/ProductInterface";
import { CreateProductStepCategoryValidationSchema } from "../../../services/schemas/ValidationSchema";
import ArrowSquareRightIcon from "../../icons/ArrowSquareRightIcon";
import CategoryFormInput from "./CategoryFormInput";
import Btn from "../../formComponent/btn/Btn";
import { useDispatch, useSelector } from "react-redux";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../services/store/product/ProductSlice";
import type { RootState } from "../../../services/store";

const CategoryForm = () => {
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currrentStep = productState.currentStep;
  const defaultCategoryIds =
    productState.productPageValues[1]?.category_ids ?? [];

  const handleSubmit = (data: CreateProductStepCategoryInterface) => {
    dispatch(
      setProductPageValues({
        step: 1,
        productPageValues: {
          category_ids: data.category_ids,
          isCompleted: true,
        },
      }),
    );
    dispatch(saveCurrentStep(currrentStep + 1));
  };

  return (
    <div className="flex-1 flex flex-col gap-5">
      {/* Title Part  */}
      <div className="gird gap-2.5">
        <h3 className="font-medium text-sm leading-5.25 text-text-black">
          Select category:
        </h3>
        <span className="font-normal text-sm leading-5.25 text-gray-40">
          (Which category does your product fall into?)
        </span>
      </div>
      {/* Form Part  */}
      <Formik<CreateProductStepCategoryInterface>
        initialValues={{
          isCompleted: false,
          category_ids: defaultCategoryIds,
        }}
        validationSchema={CreateProductStepCategoryValidationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({ errors, touched }) => (
          <Form className="flex flex-col gap-5 w-full flex-1">
            <CategoryFormInput
              defaultValue={defaultCategoryIds}
              error={errors?.category_ids && String(errors?.category_ids)}
            />
            <div className="flex justify-end mt-auto">
              <Btn
                isLoading={false}
                title="next"
                icon={<ArrowSquareRightIcon />}
              />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default CategoryForm;
