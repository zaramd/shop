import { authApi } from "../config";

const prefix = "dashboard";

export const GetStatisticsApi = async () => {
  const response = await authApi.get(`${prefix}/statistics`);
  return response.data.data;
};

export const GetLatestCommentsApi = async () => {
  const response = await authApi.get(`${prefix}/latest-comments`);
  return response.data.data;
};

export const GetLatestOrdersApi = async () => {
  const response = await authApi.get(`${prefix}/latest-orders`);
  return response.data;
};

export const GetOrderChartApi = async () => {
  const response = await authApi.get(`${prefix}/order-chart`);
  return response.data.data;
};

export const GetLatestNotificationsApi = async () => {
  const response = await authApi.get(`${prefix}/latest-notifications`);
  return response.data;
};
