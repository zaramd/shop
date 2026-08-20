import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  GetAttributedPropsInterface,
  ResponseAtributesDataInterface,
} from "../../../helper/Interfaces";
import {
  DeleteAttributeApi,
  GetAttributesApi,
} from "../../api/attribute/AttributesApi";

export const useGetAttributes = ({
  page,
  search,
  per_page = 15,
  category_ids = [],
}: GetAttributedPropsInterface) => {
  return useQuery<ResponseAtributesDataInterface>({
    queryKey: ["attributes", page, search, per_page, category_ids],
    queryFn: () => {
      return GetAttributesApi({ page, search, per_page, category_ids });
    },
  });
};

export const useDeleteAttribute = () => {
  return useMutation({
    mutationFn: DeleteAttributeApi,
  });
};
