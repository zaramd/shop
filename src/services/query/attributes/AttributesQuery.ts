import { useMutation, useQuery } from "@tanstack/react-query";
import type {
  AttributeInterface,
  GetAttributedPropsInterface,
  ResponseAtributesDataInterface,
} from "../../interface/AttributeInterface";
import {
  CreateAttributeApi,
  DeleteAttributeApi,
  EditAttributeApi,
  GetAttributeApi,
  GetAttributesApi,
} from "../../api/attributes/AttributesApi";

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

export const useCreateAttribute = () => {
  return useMutation({
    mutationFn: CreateAttributeApi,
  });
};

export const useGetAttribute = (attributeId: number) => {
  return useQuery<AttributeInterface>({
    queryKey: ["attribute", attributeId],
    queryFn: () => GetAttributeApi(attributeId),
    staleTime: 0,
    gcTime: 0
  });
};

export const useEditAttribute = () => {
  return useMutation({
    mutationFn: EditAttributeApi,
  });
};

export const useDeleteAttribute = () => {
  return useMutation({
    mutationFn: DeleteAttributeApi,
  });
};
