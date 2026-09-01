import type { CreateGuaranteeInterface, GetGuaranteesPropsInterface } from "../../interface/GuaranteeInterface";
import { authApi } from "../config";



const prefix = "guarantees";


export const GetGaranteesApi = async ({
  page,
  search,
  per_page = 15,
}: GetGuaranteesPropsInterface) => {
  const response = await authApi.get(`${prefix}`, {
    params: {
      page,
      search,
      per_page,
    },
  });
  return response.data;
};

export const CreateGuaranteeApi = async (data: CreateGuaranteeInterface) => {
  const response = await authApi.post(`${prefix}`, data);
  return response;
}

export const GetGuaranteeApi = async (guaranteeId: number) => {
  const response = await authApi.get(`${prefix}/${guaranteeId}`);
  return response.data.data;
}

export const EditGuaranteeApi = async ({
  guaranteeId, data
}: {
  guaranteeId: number;
  data: CreateGuaranteeInterface
}) => {
  const response = await authApi.put(`${prefix}/${guaranteeId}`, data);
  return response;
}

export const DeleteGuaranteeApi = async (GuaranteeId: number) => {
  const response = await authApi.delete(`${prefix}/${GuaranteeId}`);
  return response;
}