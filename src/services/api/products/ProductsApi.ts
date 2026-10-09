import type {
  GetProductsPropsInterface,
  ProductValueForBackInterface,
} from "../../interface/ProductInterface";
import { authApi } from "../config";

const prefix = "products";

export const GetProductsApi = async ({
  page,
  search,
  per_page = 15,
  category_ids = [],
  brand_ids = [],
  attribute_ids = [],
  feature_ids = [],
}: GetProductsPropsInterface) => {
  const response = await authApi.get(`${prefix}`, {
    params: {
      page,
      search,
      per_page,
      category_ids,
      brand_ids,
      attribute_ids,
      feature_ids,
    },
  });
  return response.data;
};

export const CreateProductApi = async (data: ProductValueForBackInterface) => {
  const response = await authApi.post(`${prefix}`, data);
  return response;
};

export const DeleteProductApi = async (productId: number) => {
  const response = await authApi.delete(`${prefix}/${productId}`);
  return response;
};

export const moveDraftProductApi = async (productId: number) => {
  const response = await authApi.patch(`${prefix}/${productId}/draft`);
  return response;
};
export const moveDuplicateProductApi = async (productId: number) => {
  const response = await authApi.get(`${prefix}/${productId}/duplicate`);
  return response;
};
