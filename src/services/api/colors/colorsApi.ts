import type { CreateColorInterface, GetColorsPropsInterface } from "../../interface/ColorInterface";
import { authApi } from "../config";

const prefix = "/colors";

export const GetColorsApi = async ({
  page,
  search,
  per_page = 15,
}: GetColorsPropsInterface) => {
  const response = await authApi.get(`${prefix}`, {
    params: {
      page,
      search,
      per_page,
    },
  });
  return response.data;
};

export const CreateColorApi = async (data: CreateColorInterface) => {
  const response = await authApi.post(`${prefix}`, data);
  return response;
};

export const getColorApi = async (colorId: number) => {
  const response = await authApi.get(`${prefix}/${colorId}`);
  return response.data.data;
};

export const EditColorApi = async ({
  colorId,
  data,
}: {
  colorId: number;
  data: CreateColorInterface;
}) => {
  const response = await authApi.put(`${prefix}/${colorId}`, data);
  return response;
};

export const DeleteColorApi = async (colorId: number) => {
  const response = await authApi.delete(`${prefix}/${colorId}`);
  return response;
};
