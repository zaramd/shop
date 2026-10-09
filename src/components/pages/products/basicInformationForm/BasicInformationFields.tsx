import { useFormikContext } from "formik";
import { LabeledInput } from "../../../formComponent/input/LabeledInput";
import type { CreateProductStepBasicInformationInterface } from "../../../../services/interface/ProductInterface";
import ChooseBrandInput from "./ChooseBrandInput";
import LabeledTextAreaInput from "../../../formComponent/input/LabeledTextAreaInput";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { useEffect } from "react";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";

const BasicInformationFields = () => {
  const { errors, touched, values } =
    useFormikContext<CreateProductStepBasicInformationInterface>();
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;
  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 2,
          productPageValues: {
            name_en: values.name_en ?? "",
            name_fa: values.name_fa ?? "",
            slug: values.slug ?? "",
            brand_id: values.brand_id ?? "",
            summary: values.summary ?? "",
            isCompleted:values.isCompleted?? false,
          },
        }),
      );
    }
  }, [saveThisStep]);

  return (
    <>
      <LabeledInput
        title=" Name"
        name="name_en"
        placeHolder="For Example: ram"
        isRequired={true}
        error={errors.name_en && touched.name_en ? errors.name_en : undefined}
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
      />
      <LabeledTextAreaInput
        title="summary"
        name="summary"
        placeHolder="For Example: laptop"
        isRequired={true}
        error={errors.summary && touched.summary ? errors.summary : undefined}
        titleCustomClass="min-w-[175px]!"
      />
    </>
  );
};

export default BasicInformationFields;
