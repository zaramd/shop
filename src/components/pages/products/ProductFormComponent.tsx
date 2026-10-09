import { useSelector } from "react-redux";
import MainCard from "../../card/MainCard";
import StepsComponent from "./StepsComponent";
import type { RootState } from "../../../services/store";
import BasicInformationForm from "./basicInformationForm/BasicInformationForm";
import GeneralAttributeForm from "./generalAttributeForm/GeneralAttributeForm";
import ColorForm from "./colorForm/ColorForm";
import StockForm from "./stockForm/StockForm";
import DescriptionForm from "./descriptionForm/DescriptionForm";
import SettingForm from "./settingForm/SettingForm";
import CategoryForm from "./categoryForm/CategoryForm";
import AttributeProvider from "./attributeForm/AttributeProvider";
import SidebarFormProvider from "./sidebarForm/SidebarFormProvider";

const ProductFormComponent = () => {
  const savedStep = useSelector(
    (state: RootState) => state.product.currentStep,
  );

  return (
    <MainCard customClass="w-[912px]!">
      <div className="min-h-[calc(100vh-220px)] flex flex-col gap-7.5 ">
        <StepsComponent />
        <div className="flex-1 flex flex-col gap-5">
          {savedStep == 1 && <CategoryForm />}
          {savedStep == 2 && <BasicInformationForm />}
          {savedStep == 3 && <AttributeProvider />}
          {savedStep == 4 && <GeneralAttributeForm />}
          {savedStep == 5 && <ColorForm />}
          {savedStep == 6 && <StockForm />}
          {savedStep == 7 && <DescriptionForm />}
          {savedStep == 8 && <SidebarFormProvider />}
          {savedStep == 9 && <SettingForm />}
        </div>
      </div>
    </MainCard>
  );
};

export default ProductFormComponent;
