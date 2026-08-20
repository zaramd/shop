import { useQuery } from "@tanstack/react-query";
import { GetCategoryDataApi } from "../../api/data/DataApi";
import type { DataCategoriesInterface } from "../../../helper/Interfaces";

export const useCategoryData = () => {
  return useQuery<DataCategoriesInterface>({
    queryKey: ["dataCategory"],
    queryFn: GetCategoryDataApi,
  });
};
