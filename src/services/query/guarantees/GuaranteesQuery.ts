import { useMutation, useQuery } from "@tanstack/react-query";
import type { GetGuaranteesPropsInterface, GuaranteeInterface, ResponseGuaranteeDataInterface } from "../../interface/GuaranteeInterface";
import { CreateGuaranteeApi, DeleteGuaranteeApi, EditGuaranteeApi, GetGaranteesApi, GetGuaranteeApi } from "../../api/guarantees/GaranteesApi";



export const useGetGuarantees = ({
    page,
    search,
    per_page = 15,
}: GetGuaranteesPropsInterface) => {
    return useQuery<ResponseGuaranteeDataInterface>({
        queryKey: ["guarantees", page, search, per_page],
        queryFn: () => GetGaranteesApi({ page, search, per_page })
        ,
    });
}

export const useCreateGuarantee = () => {
    return useMutation({
        mutationFn: CreateGuaranteeApi,
    });
}

export const useGetGuarantee = (guaranteeId: number) => {
    return useQuery<GuaranteeInterface>({
        queryKey: ['guarantee', guaranteeId],
        queryFn: () => GetGuaranteeApi(guaranteeId),
        staleTime: 0,
        gcTime: 0
    })
}

export const useEditGuarantee = () => {
    return useMutation({
        mutationFn: EditGuaranteeApi
    })
}

export const useDeleteGuarantee = () => {
    return useMutation({
        mutationFn: DeleteGuaranteeApi
    })
}