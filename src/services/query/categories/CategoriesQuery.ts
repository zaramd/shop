import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  GetCategoriesPropsInterface,
  ResponseCategoriesDataInterface,
} from "../../interface/CategoryInterface";
import {
  DeleteCategoryApi,
  GetCategoriesApi,
} from "../../api/categories/CategoriesApi";

export const useGetCategories = ({
  search,
  level,
}: GetCategoriesPropsInterface) => {
  return useQuery<ResponseCategoriesDataInterface>({
    queryKey: ["categories", level, search],
    queryFn: () => {
      return GetCategoriesApi({ search, level });
    },
  });
};

export const useDeleteCategory = () => {
  return useMutation({
    mutationFn: DeleteCategoryApi,
  });
};
