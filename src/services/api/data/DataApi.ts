import { authApi } from "../config";

const prefix = "data";

export const GetCategoryDataApi = async () => {
  const response = await authApi.get(`${prefix}/categories`);
  return response.data;
};
