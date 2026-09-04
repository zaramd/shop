import { useMutation, useQuery } from "@tanstack/react-query";
import {
  CreateColorApi,
  DeleteColorApi,
  EditColorApi,
  getColorApi,
  GetColorsApi,
} from "../../api/colors/ColorsApi";
import type {
  ColorInterface,
  GetColorsPropsInterface,
  ResponseColorDataInterface,
} from "../../interface/ColorInterface";

export const useGetColors = ({
  page,
  search,
  per_page = 15,
}: GetColorsPropsInterface) => {
  return useQuery<ResponseColorDataInterface>({
    queryKey: ["colors", page, search, per_page],
    queryFn: () => {
      return GetColorsApi({ page, search, per_page });
    },
  });
};

export const useCreateColor = () => {
  return useMutation({
    mutationFn: CreateColorApi,
  });
};

export const useGetColor = (colorId: number) => {
  return useQuery<ColorInterface>({
    queryKey: ["color", colorId],
    queryFn: () => getColorApi(colorId),
    staleTime: 0,
    gcTime: 0
  });
};

export const useEditColor = () => {
  return useMutation({
    mutationFn: EditColorApi,
  });
};

export const useDeleteColor = () => {
  return useMutation({
    mutationFn: DeleteColorApi,
  });
};
