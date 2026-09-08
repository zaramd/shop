import { useState } from "react";
import ModalLayout from "../layouts/modal/ModalLayout";
import type { CommentInterface } from "../../services/interface/Interfaces";
import { MessageThreeIcon } from "../icons/MessageThreeIcon";
import { CommentStatusPretiffier } from "../../helper/Index";
import { EmptyStarIcon } from "../icons/EmptyStarIcon";
import { FullStarIcon } from "../icons/FullStarIcon";
import ProfileIcon from "../icons/ProfileIcon";
import MainCard from "../card/MainCard";
import { ArrowDownIcon } from "../icons/ArrowDownIcon";
import AddSquareIcon from "../icons/AddSquareIcon";
import { MinusSquareIcon } from "../icons/MinusSquareIcon";
import ActionBtn from "../formComponent/btn/ActionBtn";
import { TickSquareIcon } from "../icons/TickSquareIcon";
import RedBtn from "../formComponent/btn/RedBtn";
import {
  useApproveComment,
  useRejectComment,
} from "../../services/query/comments/CommentsQuery";
import { useQueryClient } from "@tanstack/react-query";

interface PropsInterface {
  modalIsOpen: boolean;
  comment?: CommentInterface;
  onClose: () => void;
}

export const CommentModal = ({
  modalIsOpen,
  comment,
  onClose,
}: PropsInterface) => {
  const queryClient = useQueryClient();
  const { mutate: approveMutate, isPending: approveIsLoading } =
    useApproveComment();
  const { mutate: rejectMutate, isPending: rejectIsLoading } =
    useRejectComment();
  const rate = comment?.rate ?? 0;
  const strengths = comment?.strengths ?? [];
  const weaknesses = comment?.weaknesses ?? [];
  const [isMore, setIsMore] = useState<boolean>(false);

  const handlePublich = () => {
    if (!comment) return null;
    approveMutate(comment.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["latestComments"],
        });
        queryClient.invalidateQueries({
          queryKey: ["comments"],
        });
        onClose();
      },
    });
  };
  const handleReject = () => {
    if (!comment) return null;
    rejectMutate(comment.id, {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["latestComments"],
        });
        queryClient.invalidateQueries({
          queryKey: ["comments"],
        });
        onClose();
      },
    });
  };

  return (
    <ModalLayout
      isOpen={modalIsOpen}
      onClose={onClose}
      title={null}
      bg="bg-white"
    >
      <div className="grid gap-5 w-161.25">
        <div className="flex gap-1 bg-primary-light items-center justify-start p-3.75 rounded-md text-white">
          <MessageThreeIcon />
          <span className="font-medium text-md leading-4.5">comment</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="py-2.5 px-5 rounded-md bg-surface-inside">
            <span
              style={{ color: comment?.status_info.color }}
              className="font-normal text-sm leading-4.5"
            >
              {CommentStatusPretiffier(comment?.status ?? "")}
            </span>
          </div>
          <div className="py-2.5 px-5 rounded-md bg-surface-inside">
            <span className="text-orange font-normal text-sm leading-4.5">
              Reports: {comment?.dislike}
            </span>
          </div>
          <div className="flex py-2.5 px-5 rounded-md bg-primary-light">
            {[...Array(5)].map((_, index) =>
              index < rate ? (
                <FullStarIcon key={index} />
              ) : (
                <EmptyStarIcon key={index} />
              ),
            )}
          </div>
        </div>
        <div className="text-start">
          <span className="text-sm font-normal leading-5.25">
            {comment?.related.bread_crumb}
          </span>
        </div>
        <div className="flex gap-0.5 items-center justify-start text-text-black">
          <ProfileIcon />
          <span className="font-normal text-sm leading-4.5">
            {comment?.user.full_name}:
          </span>
        </div>
        <MainCard customClass="flex-col items-start gap-2.5">
          <span className="font-normal text-sm leading-4.5 text-text-black">
            Comment title:
          </span>
          <div className="p-2.5 rounded-md border border-text-black bg-gray-95 w-full text-start">
            <span className="font-normal text-sm leading-4.5 text-text-black">
              {comment?.title}
            </span>
          </div>
        </MainCard>
        <MainCard>
          <div className="w-full grid grid-cols-12 gap-2.5 items-start">
            <p
              className={`col-span-11 overflow-hidden font-light text-xs leading-4.5 max-h-10 text-text-black text-start transition-all duration-500 ${
                isMore ? "max-h-96!" : "line-clamp-2"
              }`}
            >
              {comment?.body}
            </p>
            <button onClick={() => setIsMore((prev) => !prev)}>
              <span>
                <ArrowDownIcon rotate={`${isMore ? "180deg" : "0deg"}`} />
              </span>
            </button>
          </div>
        </MainCard>
        <div className="grid grid-cols-2 gap-10">
          <MainCard>
            <div className="grid gap-2.5 w-full">
              <div className="flex gap-1 text-green items-center justify-start">
                <AddSquareIcon />
                <span className="font-normal text-md leading-4.5">
                  Positive points
                </span>
              </div>
              {strengths.map((s, index) => (
                <div
                  key={index}
                  className="p-2.5 rounded-md bg-white text-left"
                >
                  <span className="font-normal text-sm leading-4.5"> {s}</span>
                </div>
              ))}
            </div>
          </MainCard>
          <MainCard>
            <div className="grid gap-2.5 w-full">
              <div className="flex gap-1 text-red-secondary items-center justify-start">
                <MinusSquareIcon />
                <span className="font-normal text-md leading-4.5">
                  Positive points
                </span>
              </div>
              {weaknesses.map((w, index) => (
                <div
                  key={index}
                  className="p-2.5 rounded-md bg-white text-left"
                >
                  <span className="font-normal text-sm leading-4.5"> {w}</span>
                </div>
              ))}
            </div>
          </MainCard>
        </div>
        <MainCard>
          <div className="flex items-center justify-between w-full">
            <span className="font-normal text-sm leading-4.5">
              Change status to:
            </span>
            <div className="flex gap-2">
              <ActionBtn
                disabled={!comment?.approvable}
                isDark={true}
                title="publish"
                icon={<TickSquareIcon />}
                isLoading={approveIsLoading}
                onclick={() => handlePublich()}
              />
              {/*TODO: OPEN TEXTAREA FOR REASON FOR REJECTION */}
              <RedBtn
                disabled={!comment?.rejectable}
                title="reject"
                icon={<MinusSquareIcon />}
                isLoading={rejectIsLoading}
                onclick={() => handleReject()}
              />
            </div>
          </div>
        </MainCard>
      </div>
    </ModalLayout>
  );
};
