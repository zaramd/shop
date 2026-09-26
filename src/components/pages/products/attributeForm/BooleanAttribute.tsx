import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";
import type { AttributeInterface } from "../../../../services/interface/ProductInterface";
import MainCard from "../../../card/MainCard";

interface PropsInterface {
  attribute: AttributeSummaryInterface & {
    values: AttributeInterface;
  };
}
const BooleanAttribute = ({ attribute }: PropsInterface) => {
  return (
    <MainCard>
      <span className="font-normal text-sm leading-[98%] text-text-black">
        {attribute.values.value}
      </span>
    </MainCard>
  );
};

export default BooleanAttribute;
