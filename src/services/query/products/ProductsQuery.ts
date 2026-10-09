import { useMutation, useQuery } from "@tanstack/react-query";
import {
  CreateProductApi,
  DeleteProductApi,
  GetProductsApi,
  moveDraftProductApi,
  moveDuplicateProductApi,
} from "../../api/products/ProductsApi";
import type {
  GetProductsPropsInterface,
  ResponseProductsDataInterface,
} from "../../interface/ProductInterface";

export const useGetProducts = ({
  page,
  search,
  per_page = 15,
  category_ids = [],
  brand_ids = [],
  attribute_ids = [],
  feature_ids = [],
}: GetProductsPropsInterface) => {
  return useQuery<ResponseProductsDataInterface>({
    queryKey: [
      "products",
      page,
      search,
      per_page,
      category_ids,
      brand_ids,
      attribute_ids,
      feature_ids,
    ],
    queryFn: () => {
      return GetProductsApi({
        page,
        search,
        per_page,
        category_ids,
        brand_ids,
        attribute_ids,
        feature_ids,
      });
    },
  });
};

export const useCreateProduct = () => {
  return useMutation({
    mutationFn: CreateProductApi,
  });
};

export const useDeleteProduct = () => {
  return useMutation({
    mutationFn: DeleteProductApi,
  });
};
export const useMoveDraftProduct = () => {
  return useMutation({
    mutationFn: moveDraftProductApi,
  });
};
export const useDuplicateProduct = () => {
  return useMutation({
    mutationFn: moveDuplicateProductApi,
  });
};
