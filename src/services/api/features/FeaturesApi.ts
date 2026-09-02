import type { CreateFeatureInterface, GetFeaturesPropsInterface } from "../../interface/FeatureInterface";
import { authApi } from "../config";

const prefix = "/features";

export const GetFeaturesApi = async ({
  page,
  search,
  per_page = 15,
}: GetFeaturesPropsInterface) => {
  const response = await authApi.get(`${prefix}`, {
    params: {
      page,
      search,
      per_page,
    },
  });
  return response.data;
};
export const CreateFeatureApi = async (data: CreateFeatureInterface) => {
  const response = await authApi.post(`${prefix}`, data);
  return response;
};
export const getFeatureApi = async (featureId: number) => {
  const response = await authApi.get(`${prefix}/${featureId}`);
  return response.data.data;
};
export const EditFeatureApi = async ({
  featureId,
  data,
}: {
  featureId: number;
  data: CreateFeatureInterface;
}) => {
  const response = await authApi.put(`${prefix}/${featureId}`, data);
  return response;
};
export const DeleteFeatureApi = async (featureId: number) => {
  const response = await authApi.delete(`${prefix}/${featureId}`);
  return response;
};
