import { useField, useFormikContext } from "formik";
import type {
  ColorItemInterface,
  CreateProductStepStockInterface,
} from "../../../../services/interface/ProductInterface";
import type { GuaranteeSummaryInterface } from "../../../../services/interface/GuaranteeInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { useEffect } from "react";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";

interface PropsInterface {
  selectedColorId?: number;
  guarantees?: GuaranteeSummaryInterface[];
  guaranteesIsLoading: boolean;
}
const ColorFormField = ({
  selectedColorId,
  guarantees = [],
  guaranteesIsLoading,
}: PropsInterface) => {
  const [Field, meta, helpers] = useField<ColorItemInterface[]>("items");
  const colorLists = Field.value ?? [];
  const index = colorLists.findIndex(
    (list) => list.color_id === selectedColorId,
  );
  const colorItem = colorLists[index] ?? {};
  const itemError = Array.isArray(meta.error)
    ? (meta.error[index] as
        | Partial<Record<keyof ColorItemInterface, string>>
        | undefined)
    : undefined;
  const itemTouched = Array.isArray(meta.touched)
    ? meta.touched[index]
    : undefined;
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;
  const { values } = useFormikContext<CreateProductStepStockInterface>();

  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 6,
          productPageValues: {
            items: values.items ?? [],
            isCompleted: values.isCompleted ?? false,
          },
        }),
      );
    }
  }, [saveThisStep]);

  if (!selectedColorId) return null;

  const updateField = (field: keyof ColorItemInterface, value: any) => {
    const updated = colorLists.map((list) =>
      list.color_id === selectedColorId ? { ...list, [field]: value } : list,
    );

    helpers.setValue(updated);
  };
  return (
    <>
      {/* Product Inventory */}
      <div className="flex gap-2.5">
        <div className="bg-white border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit text-left w-39.75">
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            Product Inventory:
          </span>
        </div>
        <div className="w-full grid gap-2.5 bg-white p-3.75 rounded-lg h-fit">
          {/* Inventory PART  */}
          <div className="grid">
            <div className="flex gap-2.5 items-center">
              <span className="whitespace-nowrap font-medium text-md leading-5.25">
                stock:*
              </span>
              <input
                type="number"
                className={`border border-white bg-surface-inside rounded-md p-2.5 text-md font-medium leading-5.25 placeholder-gray-80
                   text-text-black hide-scrollbar transition-all ${!!itemError?.stock && meta.touched && "border-red!"}`}
                placeholder="Enter stock"
                value={colorItem.stock ?? ""}
                onChange={(e) => {
                  updateField("stock", e.target.value);
                }}
              />
              <span className="whitespace-nowrap font-medium text-md leading-5.25">
                units
              </span>
            </div>
            <div className="min-h-6 text-left">
              <span className="text-red text-sm">
                {!!itemError?.stock && meta.touched && itemError.stock}
              </span>
            </div>
          </div>
          {/* max Quantity */}
          <div className="grid">
            <div className="flex gap-2.5 items-center">
              <span className="whitespace-nowrap font-medium text-md leading-5.25">
                Maximum number of items per shopping cart:
              </span>
              <input
                type="number"
                className={`border border-white bg-surface-inside rounded-md p-2.5 text-md font-medium leading-5.25 placeholder-gray-80
                   text-text-black hide-scrollbar transition-all ${!!itemError?.max_qty && itemTouched?.max_qty && "border-red!"}`}
                placeholder="Enter Maximum Quantity"
                value={colorItem.max_qty ?? ""}
                onChange={(e) => {
                  updateField("max_qty", e.target.value);
                }}
              />
              <span className="whitespace-nowrap font-medium text-md leading-5.25">
                units
              </span>
            </div>
            <div className="min-h-6 text-left">
              <span className="text-red text-sm">
                {!!itemError?.max_qty &&
                  itemTouched?.max_qty &&
                  itemError.max_qty}
              </span>
            </div>
          </div>
          <span className="font-normal text-sm leading-5.25 text-primary-primary">
            If a maximum sales limit is not specified, sales to each user will
            be determined based on available stock.
          </span>
        </div>
      </div>
      {/* Product base price */}
      <div className="flex gap-2.5">
        <div className="bg-white border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit text-left w-39.75 shrink-0">
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            Final cost:*
          </span>
        </div>
        <div className="w-full grid gap-2.5  h-fit">
          {/*  Final cost*/}
          <input
            type="number"
            className={`border border-surface-inside bg-white rounded-md p-4 text-md font-medium leading-5.25
                 placeholder-gray-80 text-text-black hide-scrollbar transition-all ${!!itemError?.base_price && meta.touched && "border-red!"}`}
            placeholder="Enter Maximum Quantity"
            value={colorItem.base_price ?? ""}
            onChange={(e) => {
              updateField("base_price", e.target.value);
            }}
          />
          <div className="min-h-6 text-left">
            <span className="text-red text-sm">
              {!!itemError?.base_price && meta.touched && itemError.base_price}
            </span>
          </div>
        </div>
      </div>
      {/* Product price */}
      <div className="flex gap-2.5">
        {/* label  */}
        <div className="bg-white border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit text-left w-39.75 shrink-0">
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            price:*
          </span>
        </div>
        <div className="w-full grid gap-2.5  h-fit">
          {/*  price */}
          <input
            type="number"
            className={`border border-surface-inside bg-white rounded-md p-4 text-md font-medium leading-5.25
                 placeholder-gray-80 text-text-black hide-scrollbar transition-all ${!!itemError?.price && meta.touched && "border-red!"}`}
            placeholder="Enter Maximum Quantity"
            value={colorItem.price ?? ""}
            onChange={(e) => {
              updateField("price", e.target.value);
            }}
          />
          <div className="min-h-6 text-left">
            <span className="text-red text-sm">
              {!!itemError?.price && meta.touched && itemError.price}
            </span>
          </div>
        </div>
      </div>
      {/* Guarantee */}
      <div className="flex gap-2.5">
        {/* Label  */}
        <div className="bg-white border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit text-left w-39.75 shrink-0">
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            Guarantee:
          </span>
        </div>
        <div className="w-full grid gap-2.5 h-fit">
          {/* Guarantee */}
          <select
            className={`border border-surface-inside bg-white rounded-md p-4 text-md font-medium leading-5.25
                 placeholder-gray-80 text-text-black hide-scrollbar transition-all ${!!itemError?.guarantee_id && itemTouched?.guarantee_id && "border-red!"}`}
            value={colorItem.guarantee_id ?? ""}
            onChange={(e) => {
              updateField("guarantee_id", e.target.value);
            }}
          >
            <option value="">choose guarantee</option>
            {guaranteesIsLoading && <option>Loading...</option>}
            {guarantees.map((guarantee) => (
              <option key={guarantee.id} value={guarantee.id}>
                {guarantee.name}
              </option>
            ))}
          </select>
          <div className="min-h-6 text-left">
            <span className="text-red text-sm">
              {!!itemError?.guarantee_id && itemError.guarantee_id}
            </span>
          </div>
        </div>
      </div>
      {/* Discount */}
      <div className="flex gap-2.5">
        {/* Label  */}
        <div className="bg-white border-surface-inside text-primary-dark p-3.75 rounded-lg h-fit text-left w-39.75 shrink-0">
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            Discount:
          </span>
        </div>

        {/* Discount Type */}
        <div className="grid">
          <select
            className={`border border-surface-inside bg-white rounded-md p-3.75 text-md font-medium leading-5.25
                 placeholder-gray-80 text-text-black hide-scrollbar transition-all ${!!itemError?.guarantee_id && itemTouched?.guarantee_id && "border-red!"}`}
            value={colorItem.discount_type ?? ""}
            onChange={(e) => {
              updateField("discount_type", e.target.value);
            }}
          >
            <option value="">none</option>
            {[
              { label: "percent", value: "PERCENT" },
              { label: "amount", value: "AMOUNT" },
            ].map((type, index) => (
              <option key={index} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <div className="min-h-6 text-left">
            <span className="text-red text-sm">
              {!!itemError?.discount_type &&
                itemTouched?.discount_type &&
                itemError.discount_type}
            </span>
          </div>
        </div>
        {/* Discount amount */}
        <div className="w-full grid">
          {/* Discount amount */}
          <input
            type="number"
            className={`border border-surface-inside bg-white rounded-md p-4 text-md font-medium leading-5.25
                 placeholder-gray-80 text-text-black hide-scrollbar transition-all ${!!itemError?.discount_amount && itemTouched?.discount_amount && "border-red!"}`}
            placeholder="Enter discount amount"
            value={colorItem.discount_amount ?? ""}
            onChange={(e) => {
              updateField("discount_amount", e.target.value);
            }}
          />
          <div className="min-h-6 text-left">
            <span className="text-red text-sm">
              {!!itemError?.discount_amount && itemError.discount_amount}
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ColorFormField;
