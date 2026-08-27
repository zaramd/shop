import { useMutation, useQuery } from "@tanstack/react-query";
import { DeleteProductApi, GetProductsApi } from "../../api/products/ProductsApi";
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
      "attributes",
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

export const useDeleteProduct = () => {
  return useMutation({
    mutationFn: DeleteProductApi,
  });
};

