import { useFormikContext } from "formik";
import { useColorData } from "../../../../services/query/data/DataQuery";
import ChooseColors from "./ChooseColors";
import SelectedColorForm from "./SelectedColorForm";
import type { CreateProductStepColorInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { useEffect } from "react";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";

const ColorFormFields = () => {
  const { data, isLoading } = useColorData();
  const colors = data ?? [];
  const { values } = useFormikContext<CreateProductStepColorInterface>();
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;

  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 5,
          productPageValues: {
            items: values.items ?? [],
            gallery_ids: values.gallery_ids ?? [],
            isCompleted: values.isCompleted ?? false,
          },
        }),
      );
    }
  }, [saveThisStep]);
  return (
    <div className="grid grid-cols-2">
      {/* Color Part*/}
      <div className="flex flex-col gap-5 pr-5 border-r-2 border-gray-80 h-[68vh] overflow-y-scroll hide-scrollbar">
        {/* Title Part  */}
        <div className="gird gap-2.5">
          <h3 className="font-medium text-sm leading-5.25 text-text-black">
            Select Color:
          </h3>
          <span className="font-normal text-sm leading-5.25 text-gray-40">
            (Select all colors for your product.)
          </span>
        </div>
        <ChooseColors colors={colors} isLoading={isLoading} />
      </div>
      {/* selected color Part*/}
      <div className="flex flex-col gap-5 pl-5 h-[68vh] overflow-y-scroll hide-scrollbar">
        {/* Title Part  */}
        <div className="gird gap-2.5">
          <h3 className="font-medium text-sm leading-5.25 text-text-black">
            Add Color:
          </h3>
          <span className="font-normal text-sm leading-5.25 text-gray-40">
            (Upload the image corresponding to each color, then select the
            default and main product image.)
          </span>
        </div>
        <SelectedColorForm />
      </div>
    </div>
  );
};

export default ColorFormFields;
