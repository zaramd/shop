import { createContext, useContext, useState, type ReactNode } from "react";
import AddAttributeModal from "../../../components/pages/products/attributeForm/AddAttributeModal";
import { useAttributeData } from "../../query/data/DataQuery";
import type { AddedAttributesInterface } from "../../interface/ProductInterface";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";

interface AddAttributeModalContextInterface {
  openAddAttributeModal: (isMainAttribute: boolean) => void;
  closeAddAttributeModal: () => void;
  addAttributeToTable: (attribute: AddedAttributesInterface) => void;
  addSelectedAttribute: (attribute: AddedAttributesInterface) => void;
  reorderAddedAttribute: (attributes: AddedAttributesInterface[]) => void;
  removeAttributeFromTable: (attributeId: number) => void;
  addedAttributes: AddedAttributesInterface[];
}

const AddAttributeModalContext =
  createContext<AddAttributeModalContextInterface | null>(null);

export function AddAttributeModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const defaultAttributes = useSelector(
    (state: RootState) => state.product.productPageValues[3]?.attributes,
  );
  const [addModal, setAddModal] = useState<boolean>(false);
  const { data } = useAttributeData();
  const attributes = data ?? [];
  const [isMain, setIsMain] = useState<boolean>(false);
  const [addedAttributes, setAddedAttributes] = useState<
    AddedAttributesInterface[]
  >(defaultAttributes ?? []);
  const [selectedAttribute, setSelectedAttribute] =
    useState<AddedAttributesInterface | null>();

  const openAddAttributeModal = (isMainAttribute: boolean) => {
    setIsMain(isMainAttribute);
    setAddModal(true);
  };
  const closeAddAttributeModal = () => {
    setAddModal(false);
    setSelectedAttribute(null);
  };
  const addAttributeToTable = (attribute: AddedAttributesInterface) => {
    const updated = addedAttributes.filter((att) => att.id !== attribute.id);
    setAddedAttributes([...updated, attribute]);
    closeAddAttributeModal();
  };
  const removeAttributeFromTable = (attributeId: number) => {
    const updated = addedAttributes.filter((att) => att.id !== attributeId);
    setAddedAttributes(updated);
  };
  const addSelectedAttribute = (attribute: AddedAttributesInterface) => {
    setSelectedAttribute(attribute);
    openAddAttributeModal(attribute.values.is_main);
  };
  const reorderAddedAttribute = (attributes: AddedAttributesInterface[]) => {
    setAddedAttributes(attributes);
  };
  return (
    <AddAttributeModalContext.Provider
      value={{
        openAddAttributeModal,
        closeAddAttributeModal,
        addAttributeToTable,
        removeAttributeFromTable,
        addSelectedAttribute,
        reorderAddedAttribute,
        addedAttributes,
      }}
    >
      {children}
      {addModal && (
        <AddAttributeModal
          attributes={attributes}
          modalIsOpen={addModal}
          defaultAttribute={selectedAttribute}
          title={
            isMain
              ? "Define product's main attribute:"
              : "Define product's secondary attribute:"
          }
          isMain={isMain}
        />
      )}
    </AddAttributeModalContext.Provider>
  );
}

export function useAddAttributeModal() {
  const context = useContext(AddAttributeModalContext);
  if (!context) {
    throw new Error("use functions in AddAttributeModalProvider");
  }

  return context;
}
