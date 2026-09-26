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
} from "../../interface/ProductInterface";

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
}

const initialState: ProductState = {
  productPageValues: {},
  currentStep: 1,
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
  },
});

export const { saveCurrentStep, setProductPageValues, resetProductForm } =
  productSlice.actions;

export const { selectLastCompletedStep, hasCompletedValue } =
  productSlice.selectors;

export default productSlice.reducer;
