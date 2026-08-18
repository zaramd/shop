import { useMutation } from "@tanstack/react-query";
import { UploadApi } from "../../api/media/fileApi";

export const useUploadFile = () => {
  return useMutation({
    mutationFn: UploadApi,
  });
};
