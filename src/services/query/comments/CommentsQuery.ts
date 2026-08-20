import { useMutation } from "@tanstack/react-query";
import {
  ApproveCommentApi,
  RejectCommentApi,
} from "../../api/comments/CommentsApi";

export const useApproveComment = () => {
  return useMutation({
    mutationFn: ApproveCommentApi,
  });
};

export const useRejectComment = () => {
  return useMutation({
    mutationFn: RejectCommentApi,
  });
};
