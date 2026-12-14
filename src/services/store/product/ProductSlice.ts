import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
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
    setIsSubmitted: (state, action: PayloadAction<boolean>) => {
      state.isSubmitted = action.payload;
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
    getAllValueForPublish: createSelector(
      [(state: ProductState) => state.productPageValues],
      (productPageValues): ProductValueForBackInterface => {
        const colorItems = productPageValues[6]?.items.map((colorItem) => ({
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
        )[] = productPageValues[8]?.sidebars ?? [];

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

        const attributes = productPageValues[3]?.attributes.map((att) => ({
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

        const gallery_ids = productPageValues[5]?.gallery_ids.map(
          (gallery) => gallery.id,
        );

        const settings = productPageValues[9];

        return {
          category_ids: productPageValues[1]?.category_ids ?? [],
          name_fa: productPageValues[2]?.name_fa ?? "",
          name_en: productPageValues[2]?.name_en ?? "",
          slug: productPageValues[2]?.slug ?? "",
          brand_id: productPageValues[2]?.brand_id ?? 0,
          summary: productPageValues[2]?.summary ?? "",
          attributes: attributes ?? [],
          feature_ids: productPageValues[4]?.feature_ids ?? [],
          gallery_ids: gallery_ids ?? [],
          items: colorItems ?? [],
          review: productPageValues[7]?.review ?? "",
          sidebars,
          product_related_type: settings?.product_related_type ?? "AUTO",
          relative_ids: settings?.relative_ids ?? [],
          relatable: boolToNumber(settings?.relatable ?? false),
          blog_related_type: settings?.blog_related_type ?? "AUTO",
          blog_ids: settings?.blog_ids ?? [],
          blog_relatable: boolToNumber(settings?.blog_relatable ?? false),
          commentable: boolToNumber(settings?.commentable ?? false),
          wishlistable: boolToNumber(settings?.wishlistable ?? false),
          in_stock_notificationable: boolToNumber(
            settings?.in_stock_notificationable ?? false,
          ),
          weight: settings?.weight ?? "",
          shipping_type: settings?.shipping_type ?? "MOTOR_DELIVERY",
          comment_api: settings?.comment_api ?? "",
          point_amount: settings?.point_amount ?? "",
          meta_title: settings?.meta_title ?? "",
          meta_keywords: settings?.meta_keywords ?? [],
          meta_description: settings?.meta_description ?? "",
          canonical: settings?.canonical ?? "",
          status: settings?.status ?? "DRAFT",
          publish_at: settings?.publish_at ?? "",
        };
      },
    ),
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
