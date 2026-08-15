import { authApi } from "../config";

const prefix = "/colors";

export const GetColorsApi = async () => {
  const response = await authApi.get(`${prefix}`);
  return response.data;
};

export const CreateColorApi = async (data: {
  name_fa: string;
  name_en: string;
  icon_id: number;
}) => {
  const response = await authApi.post(`${prefix}`, data);
  return response;
};
