import { useQuery } from "@tanstack/react-query";
import { GetColorsApi } from "../../api/colors/colorsApi";


export const useGetColors = () => {
    return useQuery({
        queryKey: ['colors'],
        queryFn: () => {
            return GetColorsApi()
        },
    })
}