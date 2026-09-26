import type { AttributeSummaryInterface } from "../../../../services/interface/AttributeInterface";
import type { AttributeInterface } from "../../../../services/interface/ProductInterface";
import MainCard from "../../../card/MainCard";

interface PropsInterface {
  attribute: AttributeSummaryInterface & {
    values: AttributeInterface;
  };
}
const MultipleOptionAttribute = ({ attribute }: PropsInterface) => {
  const selectedOptions = attribute.options.filter((option) =>
    attribute.values.option_ids.some((id: number) => id == option.id),
  );
  return (
    <>
      <div className="grid gap-2.5">
        <span className="font-normal text-xs leading-[98%] text-text-black">
          texts:
        </span>
        {selectedOptions.map((option) => (
          <MainCard key={option.id}>
            <span className="font-normal text-sm leading-[98%] text-text-black">
              {option.name_en}
            </span>
          </MainCard>
        ))}
      </div>
    </>
  );
};

export default MultipleOptionAttribute;
