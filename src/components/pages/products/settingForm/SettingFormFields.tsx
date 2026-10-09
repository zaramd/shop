import { Field, useFormikContext } from "formik";
import { useEffect } from "react";
import type { CreateProductStepSettingInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";
import { LabeledInput } from "../../../formComponent/input/LabeledInput";
import LabeledMultiSelectInput from "../../../formComponent/input/LabeledMultiSelectInput";
import LabeledTextAreaInput from "../../../formComponent/input/LabeledTextAreaInput";
import ToggleSwitchInput from "../../../formComponent/input/ToggleSwitchInput";

const SettingFormFields = () => {
  const { values, errors, touched } =
    useFormikContext<CreateProductStepSettingInterface>();
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;

  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 9,
          productPageValues: {
            isCompleted: values?.isCompleted ?? false,
            product_related_type: values?.product_related_type ?? "AUTO",
            relative_ids: values?.relative_ids ?? [],
            relatable: values?.relatable ?? false,
            blog_related_type: values?.blog_related_type ?? "AUTO",
            blog_ids: values?.blog_ids ?? [],
            blog_relatable: values?.blog_relatable ?? false,
            commentable: values?.commentable ?? false,
            comment_api: values?.comment_api ?? "",
            wishlistable: values?.wishlistable ?? false,
            in_stock_notificationable:
              values?.in_stock_notificationable ?? false,
            weight: values?.weight ?? "",
            shipping_type: values?.shipping_type ?? "MOTOR_DELIVERY",
            point_amount: values?.point_amount ?? "",
            meta_title: values?.meta_title ?? "",
            meta_description: values?.meta_description ?? "",
            meta_keywords: values?.meta_keywords ?? [],
            canonical: values?.canonical ?? "",
            status: values?.status ?? "DRAFT",
            publish_at: values?.publish_at ?? "",
          },
        }),
      );
    }
  }, [saveThisStep]);

  return (
    <>
      {/* Shipping information part  */}
      <div className="grid gap-5">
        <h1 className="font-medium text-sm leading-5.25 text-text-black">
          Shipping Information:
        </h1>
        <LabeledInput
          title="weight(gr)"
          placeHolder="Enter weight"
          name="weight"
          type="number"
          error={
            !!errors.weight && !!touched.weight ? errors.weight : undefined
          }
          titleCustomClass="min-w-[134px]"
        />
      </div>
      {/* seo part  */}
      <div className="grid">
        <h1 className="font-medium text-sm leading-5.25 text-text-black mb-5">
          Seo:
        </h1>
        <LabeledMultiSelectInput
          title=" Meta Kewords"
          name="meta_keywords"
          placeholder="For Example: laptop"
          isRequired={true}
          error={
            errors.meta_keywords && touched.meta_keywords
              ? String(errors.meta_keywords)
              : undefined
          }
          titleCustomClass="min-w-[156px]!"
        />
        <LabeledInput
          title="canonical"
          name="canonical"
          placeHolder="For Example: laptop"
          isRequired={true}
          error={
            errors.canonical && touched.canonical ? errors.canonical : undefined
          }
          titleCustomClass="min-w-[156px]!"
        />
        <LabeledInput
          title="Meta Title"
          name="meta_title"
          placeHolder="For Example: laptop"
          isRequired={true}
          error={
            errors.meta_title && touched.meta_title
              ? errors.meta_title
              : undefined
          }
          titleCustomClass="min-w-[156px]!"
        />
        <LabeledTextAreaInput
          title="Meta Description"
          name="meta_description"
          placeHolder="For Example: laptop"
          isRequired={true}
          error={
            errors.meta_description && touched.meta_description
              ? errors.meta_description
              : undefined
          }
          titleCustomClass="min-w-[156px]!"
        />
      </div>
      {/*product point part  */}
      <div className="grid gap-5">
        <h1 className="font-medium text-sm leading-5.25 text-text-black">
          Product Points:
        </h1>
        <div className="grid gap-0.5 bg-white rounded-lg p-3.75">
          <div className="flex items-center gap-2.5">
            <span className="whitespace-nowrap font-medium text-md leading-5.25">
              Product Points:
            </span>
            <Field
              name="point_amount"
              type="number"
              className={`w-full border border-white rounded-lg p-3.75 text-md font-medium leading-5.25 placeholder-gray-80
                                 text-text-black hide-scrollbar transition-all bg-surface-inside ${
                                   errors.point_amount &&
                                   touched.point_amount &&
                                   "border-red!"
                                 }`}
              placeholder="Enter Product Points"
            />
          </div>
          <div className="min-h-6 text-left">
            <span className="text-red text-sm">
              {errors.point_amount && touched.point_amount
                ? errors.point_amount
                : undefined}
            </span>
          </div>
          <span className="font-normal text-md leading-5.25 text-text-black">
            Important: If this field is left blank, the product rating will be
            filled in automatically.
          </span>
        </div>
      </div>
      {/*User Comments Api  */}
      <div className="grid gap-5">
        <h1 className="font-medium text-sm leading-5.25 text-text-black">
          User Comments and Permissions:
        </h1>
        <div className="grid bg-white rounded-lg p-3.75">
          <div className="flex gap-2.5 items-center">
            <span className="whitespace-nowrap font-medium text-md leading-5.25">
              comment API:
            </span>
            <Field
              name="comment_api"
              type="number"
              className={`w-full border border-white rounded-lg p-3.75 text-md font-medium leading-5.25 placeholder-gray-80
                                 text-text-black hide-scrollbar transition-all bg-surface-inside `}
              placeholder="Enter Product Points"
            />
          </div>
        </div>
      </div>
      {/*User Commentable  */}
      <div className="grid gap-2.5 bg-white rounded-lg p-3.75">
        <label className="flex gap-2.5 items-center cursor-pointer">
          <ToggleSwitchInput name="commentable" />
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            User Reviews and Ratings:
          </span>
        </label>
      </div>
      {/*User wishlistable  */}
      <div className="grid gap-2.5 bg-white rounded-lg p-3.75">
        <label className="flex gap-2.5 items-center cursor-pointer">
          <ToggleSwitchInput name="wishlistable" />
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            Ability to add products to the wishlist
          </span>
        </label>
      </div>
      {/*User in_stock_notificationable  */}
      <div className="grid gap-2.5 bg-white rounded-lg p-3.75">
        <label className="flex gap-2.5 items-center cursor-pointer">
          <ToggleSwitchInput name="in_stock_notificationable" />
          <span className="whitespace-nowrap font-medium text-md leading-5.25">
            Ability to add products to the "Notify Me" list
          </span>
        </label>
      </div>
    </>
  );
};

export default SettingFormFields;
