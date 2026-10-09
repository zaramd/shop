import { Form, Formik } from "formik";
import type {
  AddedAttributesInterface,
  TextAttributeInterface,
} from "../../../../services/interface/ProductInterface";
import { CreateTextAttributeValidationSchema } from "../../../../services/schemas/ValidationSchema";
import CancelBtn from "../../../formComponent/btn/CancelBtn";
import { useAddAttributeModal } from "../../../../services/context/product/AddAttributeModalContext";
import FlashIcon from "../../../icons/FlashIcon";
import MainCard from "../../../card/MainCard";
import { LabeledInput } from "../../../formComponent/input/LabeledInput";
import Btn from "../../../formComponent/btn/Btn";
import LabeledTextAreaInput from "../../../formComponent/input/LabeledTextAreaInput";
import IsDefaultInput from "./IsDefaultInput";

interface PropsInterface {
  onSubmit: (data: TextAttributeInterface) => void;
  defaultValue?: AddedAttributesInterface | null;
}
const AddTextAttribute = ({ onSubmit, defaultValue }: PropsInterface) => {
  const { closeAddAttributeModal } = useAddAttributeModal();

  return (
    <Formik<TextAttributeInterface>
      initialValues={{
        value: defaultValue?.values.value ?? "",
        summary_en: defaultValue?.values.summary_en ?? "",
        summary_fa: defaultValue?.values.summary_fa ?? "",
        content: defaultValue?.values.content ?? "",
        is_default: defaultValue?.values.is_default ?? false,
      }}
      validationSchema={CreateTextAttributeValidationSchema}
      onSubmit={(values) => onSubmit(values)}
    >
      {({ errors, touched }) => (
        <Form className="grid gap-5 w-full">
          <MainCard>
            <div className="grid w-full">
              <LabeledInput
                title="Short text"
                name="value"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={errors.value && touched.value ? errors.value : undefined}
                titleCustomClass="min-w-[170px]"
              />
              <LabeledInput
                title="text"
                name="summary_en"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={
                  errors.summary_en && touched.summary_en
                    ? errors.summary_en
                    : undefined
                }
                titleCustomClass="min-w-[170px]"
              />
              <LabeledTextAreaInput
                title="Supplementary text"
                name="content"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={
                  errors.content && touched.content ? errors.content : undefined
                }
                titleCustomClass="min-w-[170px]!"
              />
              <IsDefaultInput />
            </div>
          </MainCard>
          <div className="flex items-center justify-between">
            <CancelBtn onAction={closeAddAttributeModal} />
            <Btn title="publich" icon={<FlashIcon />} isLoading={false} />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default AddTextAttribute;
