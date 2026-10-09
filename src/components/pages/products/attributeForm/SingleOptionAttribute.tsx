import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";
import type { AttributeInterface } from "../../../../services/interface/ProductInterface";
import MainCard from "../../../card/MainCard";

interface PropsInterface {
  attribute: AttributeSummaryInterface & {
    values: AttributeInterface;
  };
}
const SingleOptionAttribute = ({ attribute }: PropsInterface) => {
  return (
    <>
      <div className="grid gap-2.5">
        <span className="font-normal text-xs leading-[98%] text-text-black">
          text:
        </span>
        <MainCard>
          <span className="font-normal text-sm leading-[98%] text-text-black">
            {attribute.options
              .filter((option) => option.id === attribute.values.option_ids[0])
              .map((option) => option.name_en)}
          </span>
        </MainCard>
      </div>
      <div className="grid gap-2.5">
        <span className="font-normal text-xs leading-[98%] text-text-black">
          Supplementary text:
        </span>
        <MainCard>
          <span className="font-normal text-sm leading-[98%] text-text-black">
            {attribute.values.content}
          </span>
        </MainCard>
      </div>
    </>
  );
};

export default SingleOptionAttribute;
