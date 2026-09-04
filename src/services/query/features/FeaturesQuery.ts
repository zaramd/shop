import { useMutation, useQuery } from "@tanstack/react-query";
import type { FeatureInterface, GetFeaturesPropsInterface, ResponseFeatureDataInterface } from "../../interface/FeatureInterface";
import { CreateFeatureApi, DeleteFeatureApi, EditFeatureApi, getFeatureApi, GetFeaturesApi } from "../../api/features/FeaturesApi";

export const useGetFeatures = ({
  page,
  search,
  per_page = 15,
}: GetFeaturesPropsInterface) => {
  return useQuery<ResponseFeatureDataInterface>({
    queryKey: ["features", page, search, per_page],
    queryFn: () => {
      return GetFeaturesApi({ page, search, per_page });
    },
  });
};
export const useCreateFeature = () => {
  return useMutation({
    mutationFn: CreateFeatureApi,
  });
};
export const useGetFeature = (featureId: number) => {
  return useQuery<FeatureInterface>({
    queryKey: ["feature", featureId],
    queryFn: () => getFeatureApi(featureId),
    staleTime: 0,
    gcTime: 0
  });
};
export const useEditFeature = () => {
  return useMutation({
    mutationFn: EditFeatureApi,
  });
};
export const useDeleteFeature = () => {
  return useMutation({
    mutationFn: DeleteFeatureApi,
  });
};


