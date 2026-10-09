import { useFormikContext } from "formik";
import TextEditor from "../../../formComponent/textEditor/TextEditor";
import type { CreateProductStepDescriptionInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { useEffect } from "react";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";

const DiscriptionFormFields = () => {
  const { values } = useFormikContext<CreateProductStepDescriptionInterface>();
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;

  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 7,
          productPageValues: {
            review: values.review ?? "",
            isCompleted: values.isCompleted ?? false,
          },
        }),
      );
    }
  }, [saveThisStep]);
  
  return <TextEditor name="review" />;
};

export default DiscriptionFormFields;
