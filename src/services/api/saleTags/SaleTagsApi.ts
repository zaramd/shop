import type { CreateSaleTagInterface, GetSaleTagsPropsInterface } from "../../interface/SaleTagInterface";
import { authApi } from "../config";

const prefix = "/special-sales";


export const GetSaleTagsApi = async ({
    page,
    search,
    per_page = 15,
}: GetSaleTagsPropsInterface) => {
    const response = await authApi.get(`${prefix}`, {
        params: {
            page,
            search,
            per_page,
        },
    });
    return response.data;
};
export const CreateSaleTagApi = async (data: CreateSaleTagInterface) => {
    const response = await authApi.post(`${prefix}`, data);
    return response;
};
export const getSaleTagApi = async (saleTagId: number) => {
    const response = await authApi.get(`${prefix}/${saleTagId}`);
    return response.data.data;
};
export const EditSaleTagApi = async ({
    saleTagId,
    data,
}: {
    saleTagId: number;
    data: CreateSaleTagInterface;
}) => {
    const response = await authApi.put(`${prefix}/${saleTagId}`, data);
    return response;
};
export const DeleteSaleTagApi = async (saleTagId: number) => {
    const response = await authApi.delete(`${prefix}/${saleTagId}`);
    return response;
};
