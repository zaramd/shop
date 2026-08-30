import type {
  CreateCategoryInterface,
  GetCategoriesPropsInterface,
} from "../../interface/CategoryInterface";
import { authApi } from "../config";

const prefix = "categories";

export const GetCategoriesApi = async ({
  search,
  level,
}: GetCategoriesPropsInterface) => {
  const response = await authApi.get(`${prefix}`, {
    params: {
      search,
      level,
    },
  });
  return response.data.data;
};

export const CreateCategoryApi = async (data: CreateCategoryInterface) => {
  const response = await authApi.post(`${prefix}`, data);
  return response;
};

export const GetCategoryApi = async (categoryId: number) => {
  const response = await authApi.get(`${prefix}/${categoryId}`);
  return response.data.data;
};

export const EditCategoryApi = async ({
  categoryId,
  data,
}: {
  categoryId: number;
  data: CreateCategoryInterface;
}) => {
  const response = await authApi.put(`${prefix}/${categoryId}`, data);
  return response.data;
};

export const DeleteCategoryApi = async (categoryId: number) => {
  const response = await authApi.delete(`${prefix}/${categoryId}`);
  return response;
};
