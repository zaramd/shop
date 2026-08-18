import { useQuery } from "@tanstack/react-query";
import {
  GetLatestCommentsApi,
  GetLatestNotificationsApi,
  GetOrderChartApi,
  GetStatisticsApi,
} from "../../api/dashboard/DashboardApi";
import type { StatisticsInterface } from "../../../helper/Interfaces";

const staleTime = 10 * 60 * 1000; //10 minute

export const useStatistics = () => {
  return useQuery<StatisticsInterface>({
    queryKey: ["statistics"],
    queryFn: GetStatisticsApi,
    staleTime: staleTime,
  });
};

export const useLatestComments = () => {
  return useQuery({
    queryKey: ["latestComments"],
    queryFn: GetLatestCommentsApi,
    staleTime: staleTime,
  });
};

export const useOrderChart = () => {
  return useQuery({
    queryKey: ["orderChart"],
    queryFn: GetOrderChartApi,
    staleTime: staleTime,
  });
};

export const useLatestNotifications = () => {
  return useQuery({
    queryKey: ["latestNotifications"],
    queryFn: GetLatestNotificationsApi,
    staleTime: staleTime,
  });
};
