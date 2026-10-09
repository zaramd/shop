import { useAddAttributeModal } from "../../../../services/context/product/AddAttributeModalContext";
import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";
import type {
  AddedAttributesInterface,
  MultipleOptionsAttributeInterface,
} from "../../../../services/interface/ProductInterface";
import { Form, Formik } from "formik";
import { CreateMultipleOptionAttributeValidationSchema } from "../../../../services/schemas/ValidationSchema";
import CancelBtn from "../../../formComponent/btn/CancelBtn";
import Btn from "../../../formComponent/btn/Btn";
import FlashIcon from "../../../icons/FlashIcon";
import MultipleOptionListField from "./MultipleOptionListField";

interface PropsInterface {
  onSubmit: (data: MultipleOptionsAttributeInterface) => void;
  attribute: AttributeSummaryInterface;
  defaultValue?: AddedAttributesInterface | null;
}
const AddMultipleOptionAttribute = ({
  onSubmit,
  attribute,
  defaultValue,
}: PropsInterface) => {
  const { closeAddAttributeModal } = useAddAttributeModal();

  return (
    <Formik<MultipleOptionsAttributeInterface>
      initialValues={{
        option_ids: defaultValue?.values.option_ids ?? [],
      }}
      validationSchema={CreateMultipleOptionAttributeValidationSchema}
      onSubmit={(values) => onSubmit(values)}
    >
      {({ errors }) => (
        <Form className="grid gap-5 w-full">
          <MultipleOptionListField
            options={attribute.options}
            name="option_ids"
          />
          {errors.option_ids && (
            <div className="min-h-6">
              <span className="text-red text-sm">{errors.option_ids}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <CancelBtn onAction={closeAddAttributeModal} />
            <Btn title="publich" icon={<FlashIcon />} isLoading={false} />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default AddMultipleOptionAttribute;
