import { authApi } from "../config";

const prefix = "data";

export const GetCategoryDataApi = async () => {
  const response = await authApi.get(`${prefix}/categories`);
  return response.data;
};
export const GetBrandDataApi = async () => {
  const response = await authApi.get(`${prefix}/brands`);
  return response.data.data;
};
export const GetAttributeDataApi = async () => {
  const response = await authApi.get(`${prefix}/attributes`);
  return response.data.data;
};
export const GetFeatureDataApi = async () => {
  const response = await authApi.get(`${prefix}/features`);
  return response.data.data;
};
export const GetColorDataApi = async () => {
  const response = await authApi.get(`${prefix}/colors`);
  return response.data.data;
};
export const GetGuaranteeDataApi = async () => {
  const response = await authApi.get(`${prefix}/guarantees`);
  return response.data.data;
};
export const GetBlogDataApi = async () => {
  const response = await authApi.get(`${prefix}/blogs`);
  return response.data.data;
};
export const GetProductDataApi = async () => {
  const response = await authApi.get(`${prefix}/products`);
  return response.data.data;
};
