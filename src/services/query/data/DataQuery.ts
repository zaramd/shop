import { useQuery } from "@tanstack/react-query";
import {
  GetAttributeDataApi,
  GetBrandDataApi,
  GetCategoryDataApi,
  GetColorDataApi,
  GetFeatureDataApi,
} from "../../api/data/DataApi";
import type { DataCategoriesInterface } from "../../interface/DataInterface";
import type { BrandSummaryInterface } from "../../interface/BrandInterface";
import type { AttributeSummaryInterface } from "../../interface/AttributeInterface";
import type { FeatureSummaryInterface } from "../../interface/FeatureInterface";
import type { ColorSummaryInterface } from "../../interface/ColorInterface";

export const useCategoryData = () => {
  return useQuery<DataCategoriesInterface>({
    queryKey: ["dataCategory"],
    queryFn: GetCategoryDataApi,
  });
};
export const useBrandData = () => {
  return useQuery<BrandSummaryInterface[] | []>({
    queryKey: ["dataBrand"],
    queryFn: GetBrandDataApi,
  });
};
export const useAttributeData = () => {
  return useQuery<AttributeSummaryInterface[] | []>({
    queryKey: ["dataAttribute"],
    queryFn: GetAttributeDataApi,
  });
};
export const useFeatureData = () => {
  return useQuery<FeatureSummaryInterface[] | []>({
    queryKey: ["dataFeature"],
    queryFn: GetFeatureDataApi,
  });
};
export const useColorData = () => {
  return useQuery<ColorSummaryInterface[] | []>({
    queryKey: ["dataColor"],
    queryFn: GetColorDataApi,
  });
};
