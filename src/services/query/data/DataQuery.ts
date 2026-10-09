import { useQuery } from "@tanstack/react-query";
import {
  GetAttributeDataApi,
  GetBlogDataApi,
  GetBrandDataApi,
  GetCategoryDataApi,
  GetColorDataApi,
  GetFeatureDataApi,
  GetGuaranteeDataApi,
  GetProductDataApi,
} from "../../api/data/DataApi";
import type { DataCategoriesInterface } from "../../interface/DataInterface";
import type { BrandSummaryInterface } from "../../interface/BrandInterface";
import type { AttributeSummaryInterface } from "../../interface/AttributeInterface";
import type { FeatureSummaryInterface } from "../../interface/FeatureInterface";
import type { ColorSummaryInterface } from "../../interface/ColorInterface";
import type { GuaranteeSummaryInterface } from "../../interface/GuaranteeInterface";
import type { BlogSummaryInterface } from "../../interface/BlogInterface";
import type { ProductSummaryInterface } from "../../interface/ProductInterface";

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
export const useGuaranteeData = () => {
  return useQuery<GuaranteeSummaryInterface[] | []>({
    queryKey: ["dataGuarantee"],
    queryFn: GetGuaranteeDataApi,
  });
};
export const useBlogData = () => {
  return useQuery<BlogSummaryInterface[] | []>({
    queryKey: ["dataBlog"],
    queryFn: GetBlogDataApi,
  });
};
export const useProductData = () => {
  return useQuery<ProductSummaryInterface[] | []>({
    queryKey: ["dataProduct"],
    queryFn: GetProductDataApi,
  });
};
