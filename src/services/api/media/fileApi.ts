import { uploadApi } from "../config";

export const UploadApi = async (data: {
  file: File | undefined;
  path: string;
}) => {
  const response = await uploadApi.post("files/upload", data);
  return response.data;
};
