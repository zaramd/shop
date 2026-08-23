import type { FolderListsPropsInterface } from "../../interface/Interfaces";
import { authApi } from "../config";

const prefix = "/folders";

export const GetFolderListsApi = async (data: FolderListsPropsInterface) => {
  const response = await authApi.post(`${prefix}/list`, data);
  return response.data.data;
};
