import { useQuery } from "@tanstack/react-query";
import { GetFolderListsApi } from "../../api/media/FolderApi";
import type {
  FileInterface,
  FolderListsPropsInterface,
} from "../../../helper/Interfaces";

interface FolderListsResponse {
  folders: string[] | [];
  files: FileInterface[] | [];
}
export const useFolderLists = ({ path }: FolderListsPropsInterface) => {
  return useQuery<FolderListsResponse>({
    queryKey: ["folders", path],
    queryFn: () => GetFolderListsApi({ path }),
  });
};
