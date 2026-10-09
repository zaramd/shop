import { Form, Formik } from "formik";
import { useAddAttributeModal } from "../../../../services/context/product/AddAttributeModalContext";
import type {
  AddedAttributesInterface,
  BooleanAttributeInterface,
} from "../../../../services/interface/ProductInterface";
import { CreateBooleanAttributeValidationSchema } from "../../../../services/schemas/ValidationSchema";
import MainCard from "../../../card/MainCard";
import LabeledRadioInput from "../../../formComponent/input/LabeledRadioInput";
import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";
import CancelBtn from "../../../formComponent/btn/CancelBtn";
import Btn from "../../../formComponent/btn/Btn";
import FlashIcon from "../../../icons/FlashIcon";

interface PropsInterface {
  onSubmit: (data: BooleanAttributeInterface) => void;
  attribute: AttributeSummaryInterface;
  defaultValue?: AddedAttributesInterface | null;
}
const AddBooleanAttribute = ({
  onSubmit,
  attribute,
  defaultValue,
}: PropsInterface) => {
  const { closeAddAttributeModal } = useAddAttributeModal();
  const RadioData = [
    { value: "HAS", title: "It Has" },
    { value: "DOES_NOT_HAVE", title: "Has Not" },
    { value: "UNKNOWN", title: "Not Specified" },
  ];

  return (
    <Formik<BooleanAttributeInterface>
      initialValues={{
        value: defaultValue?.values.value ?? "",
      }}
      validationSchema={CreateBooleanAttributeValidationSchema}
      onSubmit={(values) => onSubmit(values)}
    >
      {({ errors, touched }) => (
        <Form className="grid gap-5 w-full">
          <MainCard>
            <div className="grid w-full">
              <LabeledRadioInput
                title={attribute.name}
                data={RadioData}
                name="value"
                isRequired={true}
                error={errors.value && touched.value ? errors.value : undefined}
              />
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

export default AddBooleanAttribute;
