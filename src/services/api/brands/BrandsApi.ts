import type { CreateBrandInterface, GetBrandsPropsInterface } from "../../interface/BrandInterface";
import { authApi } from "../config";


const prefix = "/brands";

export const GetBrandsApi = async ({
    page,
    search,
    per_page = 15,
}: GetBrandsPropsInterface) => {
    const response = await authApi.get(`${prefix}`, {
        params: {
            page,
            search,
            per_page,
        },
    });
    return response.data;
};
export const CreateBrandApi = async (data: CreateBrandInterface) => {
    const response = await authApi.post(`${prefix}`, data);
    return response;
};
export const getBrandApi = async (brandId: number) => {
    const response = await authApi.get(`${prefix}/${brandId}`);
    return response.data.data;
};
export const EditBrandApi = async ({
    brandId,
    data,
}: {
    brandId: number;
    data: CreateBrandInterface;
}) => {
    const response = await authApi.put(`${prefix}/${brandId}`, data);
    return response;
};
export const DeleteBrandApi = async (brandId: number) => {
    const response = await authApi.delete(`${prefix}/${brandId}`);
    return response;
};

