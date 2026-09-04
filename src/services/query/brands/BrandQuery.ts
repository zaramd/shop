import { useMutation, useQuery } from "@tanstack/react-query";
import type { BrandInterface, GetBrandsPropsInterface, ResponseBrandDataInterface } from "../../interface/BrandInterface";
import { CreateBrandApi, DeleteBrandApi, EditBrandApi, getBrandApi, GetBrandsApi } from "../../api/brands/BrandsApi";

export const useGetBrands = ({
    page,
    search,
    per_page = 15,
}: GetBrandsPropsInterface) => {
    return useQuery<ResponseBrandDataInterface>({
        queryKey: ["brands", page, search, per_page],
        queryFn: () => {
            return GetBrandsApi({ page, search, per_page });
        },
    });
};
export const useCreateBrand = () => {
    return useMutation({
        mutationFn: CreateBrandApi,
    });
};
export const useGetBrand = (brandId: number) => {
    return useQuery<BrandInterface>({
        queryKey: ["brand", brandId],
        queryFn: () => getBrandApi(brandId),
        staleTime: 0,
        gcTime: 0
    });
};
export const useEditBrand = () => {
    return useMutation({
        mutationFn: EditBrandApi,
    });
};
export const useDeleteColor = () => {
    return useMutation({
        mutationFn: DeleteBrandApi,
    });
};


