import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  CreateProductStepAttributesInterface,
  CreateProductStepBasicInformationInterface,
  CreateProductStepCategoryInterface,
  CreateProductStepColorInterface,
  CreateProductStepDescriptionInterface,
  CreateProductStepGeneralAttributesInterface,
  CreateProductStepSettingInterface,
  CreateProductStepSidebarInterface,
  CreateProductStepStockInterface,
  InsourceSidebarInterface,
  OutsourceSidebarInterface,
  ProductValueForBackInterface,
} from "../../interface/ProductInterface";
import { boolToNumber } from "../../../helper/Index";

export interface ProductStepDataMap {
  1: CreateProductStepCategoryInterface;
  2: CreateProductStepBasicInformationInterface;
  3: CreateProductStepAttributesInterface;
  4: CreateProductStepGeneralAttributesInterface;
  5: CreateProductStepColorInterface;
  6: CreateProductStepStockInterface;
  7: CreateProductStepDescriptionInterface;
  8: CreateProductStepSidebarInterface;
  9: CreateProductStepSettingInterface;
}
interface ProductState {
  productPageValues: Partial<ProductStepDataMap>;
  currentStep: number;
  isSubmitted: boolean;
  saveThisStep: boolean;
}

const initialState: ProductState = {
  productPageValues: {},
  currentStep: 1,
  isSubmitted: false,
  saveThisStep: false,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    saveCurrentStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
    setProductPageValues: (
      state,
      action: PayloadAction<
        {
          [K in keyof ProductStepDataMap]: {
            step: K;
            productPageValues: ProductStepDataMap[K];
          };
        }[keyof ProductStepDataMap]
      >,
    ) => {
      state.productPageValues[action.payload.step] = action.payload
        .productPageValues as any;
    },
    resetProductForm: (state) => {
      state.currentStep = 1;
      state.productPageValues = {};
    },
    setIsSubmitted: (state) => {
      state.isSubmitted = true;
    },
    setSaveThisStep: (state, action: PayloadAction<boolean>) => {
      state.saveThisStep = action.payload;
    },
  },
  selectors: {
    selectLastCompletedStep: (state): number => {
      const completedSteps = Object.entries(state.productPageValues)
        .filter(([, value]) => value?.isCompleted)
        .map(([step]) => Number(step));
      return completedSteps.length > 0 ? Math.max(...completedSteps) : 0;
    },
    hasCompletedValue: (state): boolean => {
      return Object.entries(state.productPageValues).some(
        ([, value]) => value?.isCompleted,
      );
    },
    getAllValueForPublish: (state): ProductValueForBackInterface | null => {
      const colorItems = state.productPageValues[6]?.items.map((colorItem) => ({
        color_id: colorItem.color_id,
        is_main: boolToNumber(colorItem.is_main),
        main_id: colorItem.main_id,
        main: colorItem.main,
        guarantee_id: colorItem.guarantee_id,
        base_price: colorItem.base_price,
        price: colorItem.price,
        discount_type: colorItem.discount_type,
        discount_amount: colorItem.discount_amount,
        stock: colorItem.stock,
        max_qty: colorItem.max_qty,
      }));
      const addedSidebars: (
        | InsourceSidebarInterface
        | OutsourceSidebarInterface
      )[] = state.productPageValues[8]?.sidebars ?? [];

      const sidebars = {
        insource: addedSidebars
          .filter(
            (sidebar): sidebar is InsourceSidebarInterface =>
              sidebar.source === "INSOURCE",
          )
          .map((sidebar) => ({
            id: sidebar.item_id,
            type: sidebar.type,
            status: sidebar.status,
            priority: sidebar.priority,
          })),
        outsource: addedSidebars
          .filter(
            (sidebar): sidebar is OutsourceSidebarInterface =>
              sidebar.source === "OUTSOURCE",
          )
          .map((sidebar) => ({
            title: sidebar.title,
            summary: sidebar.summary,
            link: sidebar.link,
            poster_id: sidebar.poster_id,
            type: sidebar.type,
            status: sidebar.status,
            priority: sidebar.priority,
          })),
      };
      const attributes = state.productPageValues[3]?.attributes.map((att) => ({
        id: att.values.id,
        priority: att.values.priority,
        is_default: boolToNumber(att.values.is_default),
        is_main: boolToNumber(att.values.is_main),
        value: att.values.value,
        summary_fa: att.values.summary_fa,
        summary_en: att.values.summary_en,
        content: att.values.content,
        option_ids: att.values.option_ids,
      }));
      const gallery_ids = state.productPageValues[5]?.gallery_ids.map(
        (gallery) => gallery.id,
      );
      const allVAlues: ProductValueForBackInterface = {
        category_ids: state.productPageValues[1]?.category_ids ?? [],
        name_fa: state.productPageValues[2]?.name_fa ?? "",
        name_en: state.productPageValues[2]?.name_en ?? "",
        slug: state.productPageValues[2]?.slug ?? "",
        brand_id: state.productPageValues[2]?.brand_id ?? 0,
        summary: state.productPageValues[2]?.summary ?? "",
        attributes: attributes ?? [],
        feature_ids: state.productPageValues[4]?.feature_ids ?? [],
        gallery_ids: gallery_ids ?? [],
        items: colorItems ?? [],
        review: state.productPageValues[7]?.review ?? "",
        sidebars,
        product_related_type:
          state.productPageValues[9]?.product_related_type ?? "AUTO",
        relative_ids: state.productPageValues[9]?.relative_ids ?? [],
        relatable: state.productPageValues[9]?.relatable
          ? boolToNumber(state.productPageValues[9]?.relatable)
          : 0,
        blog_related_type:
          state.productPageValues[9]?.blog_related_type ?? "AUTO",
        blog_ids: state.productPageValues[9]?.blog_ids ?? [],
        blog_relatable: state.productPageValues[9]?.blog_relatable
          ? boolToNumber(state.productPageValues[9]?.blog_relatable)
          : 0,
        commentable: state.productPageValues[9]?.commentable
          ? boolToNumber(state.productPageValues[9]?.commentable)
          : 0,
        wishlistable: state.productPageValues[9]?.wishlistable
          ? boolToNumber(state.productPageValues[9]?.wishlistable)
          : 0,
        in_stock_notificationable: state.productPageValues[9]
          ?.in_stock_notificationable
          ? boolToNumber(state.productPageValues[9]?.in_stock_notificationable)
          : 0,
        weight: state.productPageValues[9]?.weight ?? "",
        shipping_type:
          state.productPageValues[9]?.shipping_type ?? "MOTOR_DELIVERY",
        comment_api: state.productPageValues[9]?.comment_api ?? "",
        point_amount: state.productPageValues[9]?.point_amount ?? "",
        meta_title: state.productPageValues[9]?.meta_title ?? "",
        meta_keywords: state.productPageValues[9]?.meta_keywords ?? [],
        meta_description: state.productPageValues[9]?.meta_description ?? "",
        canonical: state.productPageValues[9]?.canonical ?? "",
        status: state.productPageValues[9]?.status ?? "DRAFT",
        publish_at: state.productPageValues[9]?.publish_at ?? "",
      };
      return allVAlues;
    },
  },
});

export const {
  saveCurrentStep,
  setProductPageValues,
  resetProductForm,
  setIsSubmitted,
  setSaveThisStep,
} = productSlice.actions;

export const {
  selectLastCompletedStep,
  hasCompletedValue,
  getAllValueForPublish,
} = productSlice.selectors;

export default productSlice.reducer;
