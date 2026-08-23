import type {
  CreateAttributeInterface,
  GetAttributedPropsInterface,
} from "../../interface/AttributeInterface";
import { authApi } from "../config";

const prefix = "attributes";

export const GetAttributesApi = async ({
  page,
  search,
  per_page = 15,
  category_ids = [],
}: GetAttributedPropsInterface) => {
  const response = await authApi.get(`${prefix}`, {
    params: {
      page,
      search,
      per_page,
      category_ids,
    },
  });
  return response.data;
};

export const CreateAttributeApi = async (data: CreateAttributeInterface) => {
  const response = await authApi.post(`${prefix}`, data);
  return response;
};

export const GetAttributeApi = async (attributeId: number) => {
  const response = await authApi.get(`${prefix}/${attributeId}`);
  return response.data.data;
};

export const EditAttributeApi = async ({
  attributeId,
  data,
}: {
  attributeId: number;
  data: CreateAttributeInterface;
}) => {
  const response = await authApi.put(`${prefix}/${attributeId}`, data);
  return response.data;
};

export const DeleteAttributeApi = async (attributeId: number) => {
  const response = await authApi.delete(`${prefix}/${attributeId}`);
  return response;
};
