import { AddSidebarModalProvider } from "../../../../services/context/product/AddSidebarModalContext";
import SidebarForm from "./SidebarForm";

const SidebarFormProvider = () => {
  return (
    <AddSidebarModalProvider>
      <SidebarForm />
    </AddSidebarModalProvider>
  );
};

export default SidebarFormProvider;
