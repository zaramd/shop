import { useMutation, useQuery } from "@tanstack/react-query";
import type { GetSaleTagsPropsInterface, ResponseSaleTagDataInterface, SaleTagInterface } from "../../interface/SaleTagInterface";
import { CreateSaleTagApi, DeleteSaleTagApi, EditSaleTagApi, getSaleTagApi, GetSaleTagsApi } from "../../api/saleTags/SaleTagsApi";

export const useGetSaleTags = ({
  page,
  search,
  per_page = 15,
}: GetSaleTagsPropsInterface) => {
  return useQuery<ResponseSaleTagDataInterface>({
    queryKey: ["specialSales", page, search, per_page],
    queryFn: () => {
      return GetSaleTagsApi({ page, search, per_page });
    },
  });
};

export const useCreateSaleTag = () => {
  return useMutation({
    mutationFn: CreateSaleTagApi,
  });
};

export const useGetSaleTag = (saleTagId: number) => {
  return useQuery<SaleTagInterface>({
    queryKey: ["specialSale", saleTagId],
    queryFn: () => getSaleTagApi(saleTagId),
    staleTime: 0,
    gcTime:0
  });
};

export const useEditSaleTag = () => {
  return useMutation({
    mutationFn: EditSaleTagApi,
  });
};

export const useDeleteSaleTag = () => {
  return useMutation({
    mutationFn: DeleteSaleTagApi,
  });
};
