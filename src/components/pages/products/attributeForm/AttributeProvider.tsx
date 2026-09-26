import { AddAttributeModalProvider } from "../../../../services/context/product/AddAttributeModalContext";
import AttributeForm from "./AttributeForm";

const AttributeProvider = () => {
  return (
    <AddAttributeModalProvider>
      <AttributeForm />
    </AddAttributeModalProvider>
  );
};

export default AttributeProvider;
