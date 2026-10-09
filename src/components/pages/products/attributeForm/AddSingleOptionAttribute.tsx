import { Form, Formik } from "formik";
import { useAddAttributeModal } from "../../../../services/context/product/AddAttributeModalContext";
import type {
  AddedAttributesInterface,
  SingleOptionAttributeInterface,
} from "../../../../services/interface/ProductInterface";
import { CreateSingleOptionAttributeValidationSchema } from "../../../../services/schemas/ValidationSchema";
import MainCard from "../../../card/MainCard";
import CancelBtn from "../../../formComponent/btn/CancelBtn";
import FlashIcon from "../../../icons/FlashIcon";
import Btn from "../../../formComponent/btn/Btn";
import IsDefaultInput from "./IsDefaultInput";
import {
  type AttributeOptionsInterface,
  type AttributeSummaryInterface,
} from "../../../../services/interface/AttributeInterface";
import LabeledTextAreaInput from "../../../formComponent/input/LabeledTextAreaInput";
import SearchInput from "../../../formComponent/input/SearchInput";
import SingleOptionListField from "./SingleOptionListField";
import { useState } from "react";

interface PropsInterface {
  onSubmit: (data: SingleOptionAttributeInterface) => void;
  attribute: AttributeSummaryInterface;
  defaultValue?: AddedAttributesInterface | null;
}
const AddSingleOptionAttribute = ({
  onSubmit,
  attribute,
  defaultValue,
}: PropsInterface) => {
  const { closeAddAttributeModal } = useAddAttributeModal();
  const [filteredOptions, setFilteredOptions] = useState<
    AttributeOptionsInterface[]
  >(attribute.options);

  const handleSearch = (value: string) => {
    if (!value) setFilteredOptions(attribute.options);
    setFilteredOptions(
      attribute.options.filter((option) =>
        option.name_en.toLowerCase().includes(value.toLowerCase()),
      ),
    );
  };

  return (
    <Formik<SingleOptionAttributeInterface>
      initialValues={{
        content: defaultValue?.values.content ?? "",
        is_default: defaultValue?.values.is_default ?? false,
        option_ids: defaultValue?.values.option_ids ?? [],
      }}
      validationSchema={CreateSingleOptionAttributeValidationSchema}
      onSubmit={(values) => onSubmit(values)}
    >
      {({ errors, touched }) => (
        <Form className="grid gap-5 w-full">
          <div className="grid grid-cols-2 gap-5">
            <MainCard customClass="items-start">
              <div className="flex flex-col gap-5 items-start w-full">
                <SearchInput
                  placeholderTitle="search"
                  customClass="w-full"
                  setSearchValue={(value) => handleSearch(value)}
                />
                <SingleOptionListField
                  options={filteredOptions}
                  name="option_ids"
                />
              </div>
            </MainCard>
            <MainCard>
              <LabeledTextAreaInput
                title="Supplementary text"
                name="content"
                placeHolder="For Example: laptop"
                isRequired={true}
                error={
                  errors.content && touched.content ? errors.content : undefined
                }
                titleCustomClass="w-[170px]!"
                showLableInRow={false}
              />
            </MainCard>
          </div>
          <MainCard>
            <IsDefaultInput />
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

export default AddSingleOptionAttribute;
