import { useDispatch, useSelector } from "react-redux";
import SelectColor from "./SelectColor";
import type { RootState } from "../../../../services/store";
import { useState } from "react";
import { Form, Formik } from "formik";
import type { CreateProductStepStockInterface } from "../../../../services/interface/ProductInterface";
import { CreateProductStepStockValidationSchema } from "../../../../services/schemas/ValidationSchema";
import {
  saveCurrentStep,
  setProductPageValues,
} from "../../../../services/store/product/ProductSlice";
import ArrowSquareLeftIcon from "../../../icons/ArrowSquareLeftIcon";
import Btn from "../../../formComponent/btn/Btn";
import ArrowSquareRightIcon from "../../../icons/ArrowSquareRightIcon";
import ColorFormField from "./ColorFormField";
import { useGuaranteeData } from "../../../../services/query/data/DataQuery";

const StockForm = () => {
  const stockStep = 6;
  const colorStep = 5;
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const currentStep = productState.currentStep;
  const colorItems = productState.productPageValues[colorStep]?.items ?? [];
  const defaultValues = productState.productPageValues[stockStep];
  const savedColorItems = colorItems.map((colorItem) => {
    const savedItem = defaultValues?.items.filter(
      (v) => v.color_id === colorItem.color_id,
    );
    if (savedItem?.length) return savedItem[0];
    return colorItem;
  });
  const [selectedColorId, setSelectedColorId] = useState<number>(
    colorItems[0]?.color_id,
  );
  const { data: guarantees, isLoading: guaranteesIsLoading } =
    useGuaranteeData();

  const handleSubmit = (data: CreateProductStepStockInterface) => {
    dispatch(
      setProductPageValues({
        step: stockStep,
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
        Product availability and price:
      </h1>
      <SelectColor
        colorItems={colorItems}
        selectedColorId={selectedColorId}
        setSelectedColor={(colorId) => setSelectedColorId(colorId)}
      />
      <Formik<CreateProductStepStockInterface>
        initialValues={{
          isCompleted: defaultValues?.isCompleted ?? false,
          items: savedColorItems,
        }}
        validationSchema={CreateProductStepStockValidationSchema}
        onSubmit={(values) => handleSubmit(values)}
      >
        {({ errors, touched }) => (
          <Form className="flex flex-col gap-2.5 w-full flex-1">
            <div className="flex-1 flex flex-col content-start gap-5">
              <ColorFormField
                selectedColorId={selectedColorId}
                guarantees={guarantees}
                guaranteesIsLoading={guaranteesIsLoading}
              />
            </div>
            <div className="min-h-6 text-left">
              <span className="text-red text-sm">
                {!!errors.items &&
                  typeof errors.items == "string" &&
                  errors.items}
                {Array.isArray(errors.items) &&
                  touched.items &&
                  "Some fields are missing — please fill in all fields for every color."}
              </span>
            </div>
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

export default StockForm;
