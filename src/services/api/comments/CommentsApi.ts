import { authApi } from "../config";

const prefix = "comments";

export const ApproveCommentApi = async (commentId: number) => {
  const response = await authApi.patch(`${prefix}/${commentId}/approve`);
  return response;
};

export const RejectCommentApi = async (commentId: number) => {
  const response = await authApi.patch(`${prefix}/${commentId}/reject`);
  return response;
};
