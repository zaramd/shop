import type { GetCategoriesPropsInterface } from "../../interface/CategoryInterface";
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

export const DeleteCategoryApi = async (categoryId: number) => {
  const response = await authApi.delete(`${prefix}/${categoryId}`);
  return response;
};
