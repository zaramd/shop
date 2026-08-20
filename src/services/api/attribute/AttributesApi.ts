import type { GetAttributedPropsInterface } from "../../../helper/Interfaces";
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

export const DeleteAttributeApi = async (attributeId: number) => {
  const response = await authApi.delete(`${prefix}/${attributeId}`);
  return response;
};
