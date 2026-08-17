import { useMutation, useQuery } from "@tanstack/react-query";
import {
  CreateColorApi,
  DeleteColorApi,
  GetColorsApi,
} from "../../api/colors/colorsApi";
import type {
  GetColorsPropsInterface,
  ResponseColorDataInterface,
} from "../../../helper/Interfaces";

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

export const useDeleteColor = () => {
  return useMutation({
    mutationFn: DeleteColorApi,
  });
};
