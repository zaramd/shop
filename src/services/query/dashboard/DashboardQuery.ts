import { useQuery } from "@tanstack/react-query";
import {
  GetLatestCommentsApi,
  GetLatestNotificationsApi,
  GetLatestOrdersApi,
  GetOrderChartApi,
  GetStatisticsApi,
} from "../../api/dashboard/DashboardApi";
import type {
  ChartDataInterface,
  CommentInterface,
  StatisticsInterface,
} from "../../interface/Interfaces";

const staleTime = 10 * 60 * 1000; //10 minute

export const useStatistics = () => {
  return useQuery<StatisticsInterface>({
    queryKey: ["statistics"],
    queryFn: GetStatisticsApi,
    staleTime: staleTime,
  });
};

export const useLatestComments = () => {
  return useQuery<CommentInterface[] | []>({
    queryKey: ["latestComments"],
    queryFn: GetLatestCommentsApi,
    staleTime: staleTime,
  });
};

export const useLatestOrders = () => {
  return useQuery({
    queryKey: ["latestOrders"],
    queryFn: GetLatestOrdersApi,
    staleTime: staleTime,
  });
};

export const useOrderChart = () => {
  return useQuery<ChartDataInterface[]>({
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
