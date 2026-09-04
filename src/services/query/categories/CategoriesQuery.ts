import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  CategoryAllDataInterface,
  GetCategoriesPropsInterface,
  ResponseCategoriesDataInterface,
} from "../../interface/CategoryInterface";
import {
  CreateCategoryApi,
  DeleteCategoryApi,
  EditCategoryApi,
  GetCategoriesApi,
  GetCategoryApi,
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

export const useCreateCategory = () => {
  return useMutation({
    mutationFn: CreateCategoryApi,
  });
};

export const useGetCategory = (categoryId: number) => {
  return useQuery<CategoryAllDataInterface>({
    queryKey: ["categories", categoryId],
    queryFn: () => GetCategoryApi(categoryId),
    staleTime: 0,
    gcTime: 0
  });
};

export const useEditCategory = () => {
  return useMutation({
    mutationFn: EditCategoryApi,
  });
};

export const useDeleteCategory = () => {
  return useMutation({
    mutationFn: DeleteCategoryApi,
  });
};
