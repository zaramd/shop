import { useEffect, useState } from "react";
import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";
import MainCard from "../../../card/MainCard";
import CancelBtn from "../../../formComponent/btn/CancelBtn";
import ModalLayout from "../../../modal/ModalLayout";
import { useAddAttributeModal } from "../../../../services/context/product/AddAttributeModalContext";
import AddTextAttribute from "./AddTextAttribute";
import SearchInput from "../../../formComponent/input/SearchInput";
import type {
  AddedAttributesInterface,
  BooleanAttributeInterface,
  MultipleOptionsAttributeInterface,
  SingleOptionAttributeInterface,
  TextAttributeInterface,
} from "../../../../services/interface/ProductInterface";
import AddBooleanAttribute from "./AddBooleanAttribute";
import AddSingleOptionAttribute from "./AddSingleOptionAttribute";
import AddMultipleOptionAttribute from "./AddMultipleOptionAttribute";
interface PropsInterface {
  attributes: AttributeSummaryInterface[] | [];
  modalIsOpen: boolean;
  title: string;
  isMain: boolean;
  defaultAttribute?: AddedAttributesInterface | null;
}

const AddAttributeModal = ({
  attributes,
  modalIsOpen,
  title,
  isMain,
  defaultAttribute,
}: PropsInterface) => {
  const { closeAddAttributeModal, addAttributeToTable, addedAttributes } =
    useAddAttributeModal();
  const [filteredAttributes, setFilteredAttributes] = useState<
    AttributeSummaryInterface[] | []
  >(attributes);
  const [selectedAttribute, setSelectedAttribute] =
    useState<AttributeSummaryInterface | null>(defaultAttribute ?? null);
  const isText = selectedAttribute?.type == "TEXT";
  const isBoolean = selectedAttribute?.type == "BOOLEAN";
  const isSingleOption = selectedAttribute?.type == "SINGLE_OPTION";
  const isMultipleOption = selectedAttribute?.type == "MULTIPLE_OPTION";

  useEffect(() => {
    setFilteredAttributes(attributes);
  }, [attributes]);

  const handleSearch = (searchValue: string) => {
    setFilteredAttributes(
      attributes.filter((attribute) =>
        attribute.name.toLocaleUpperCase().includes(searchValue.toLowerCase()),
      ),
    );
  };
  const handleAddAttribute = (
    data:
      | TextAttributeInterface
      | BooleanAttributeInterface
      | SingleOptionAttributeInterface
      | MultipleOptionsAttributeInterface,
  ) => {
    if (!selectedAttribute) return;
    const lastAttribute = addedAttributes[addedAttributes.length - 1];
    const preparedAttribute = {
      ...selectedAttribute,
      values: {
        id: selectedAttribute?.id,
        priority: !!lastAttribute ? lastAttribute.values.priority + 100 : 100,
        is_default: (data as any).is_default ?? false,
        is_main: isMain,
        value: (data as any).value ?? "",
        summary_fa: (data as any).summary_en ?? "",
        summary_en: (data as any).summary_en ?? "",
        content: (data as any).content ?? "",
        option_ids: (data as any).option_ids ?? [],
      },
    };
    addAttributeToTable(preparedAttribute);
  };

  return (
    <ModalLayout
      isOpen={modalIsOpen}
      onClose={closeAddAttributeModal}
      title={title}
      bg="bg-white"
    >
      <div className=" w-179.25">
        {!selectedAttribute && (
          <div className="grid gap-5">
            <h3 className="font-medium text-md text-text-black leading-[100%] text-left">
              choose Attribute:
            </h3>
            <MainCard>
              <div className="grid gap-5 w-full">
                <SearchInput
                  placeholderTitle="search Attribute"
                  setSearchValue={(value) => handleSearch(value)}
                  customClass="w-full"
                />
                <div className="flex gap-2.5 flex-wrap content-start items-start h-110.5 overflow-y-scroll hide-scrollbar">
                  {filteredAttributes.map((attribute) => (
                    <button
                      key={attribute.id}
                      className="shrink-0 py-1.25 px-2.5 rounded-sm bg-white text-text-black transition-all hover:bg-primary-light hover:text-white"
                      onClick={() => setSelectedAttribute(attribute)}
                    >
                      <span className="font-medium text-sm leading-[140%] ">
                        {attribute.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </MainCard>
            <div className="flex justify-end">
              <CancelBtn onAction={closeAddAttributeModal} />
            </div>
          </div>
        )}
        {!!selectedAttribute && (
          <div className="grid gap-5">
            <div className="flex gap-1.25 items-center">
              <img
                className="w-6 h-6"
                src={selectedAttribute.media.icon.file}
              />
              <h3 className="font-medium text-md text-text-black leading-[100%] text-left">
                {selectedAttribute.name}:
              </h3>
            </div>
            {isText && (
              <AddTextAttribute
                onSubmit={(data) => handleAddAttribute(data)}
                defaultValue={defaultAttribute}
              />
            )}
            {isBoolean && (
              <AddBooleanAttribute
                attribute={selectedAttribute}
                onSubmit={(data) => handleAddAttribute(data)}
                defaultValue={defaultAttribute}
              />
            )}
            {isSingleOption && (
              <AddSingleOptionAttribute
                attribute={selectedAttribute}
                onSubmit={(data) => handleAddAttribute(data)}
                defaultValue={defaultAttribute}
              />
            )}
            {isMultipleOption && (
              <AddMultipleOptionAttribute
                attribute={selectedAttribute}
                onSubmit={(data) => handleAddAttribute(data)}
                defaultValue={defaultAttribute}
              />
            )}
          </div>
        )}
      </div>
    </ModalLayout>
  );
};

export default AddAttributeModal;
