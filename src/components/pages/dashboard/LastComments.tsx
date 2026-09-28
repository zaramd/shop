import MessageTextIcon from "../../icons/MessageTextIcon";
import RedirectBtn from "../../formComponent/btn/RedirectBtn";
import LastCommentsCard from "../../card/LastCommentsCard";
import { useLatestComments } from "../../../services/query/dashboard/DashboardQuery";
import { CommentModal } from "../../modal/CommentModal";
import { useState } from "react";
import type { CommentInterface } from "../../../services/interface/Interfaces";
import Loading from "../Loading";

const LastComments = () => {
  const { data, isLoading } = useLatestComments();
  const comments = data ?? [];
  const [commentModalIsOpen, setCommentModalIsOpen] = useState<boolean>(false);
  const [selectedComment, setSelectedComment] = useState<CommentInterface>();

  const handleOpenModal = (comment: CommentInterface) => {
    setSelectedComment(comment);
    setCommentModalIsOpen(true);
  };

  return (
    <div className="grid">
      <div className="flex justify-between items-center py-1.5">
        <div className="flex gap-1 items-center text-primary-light">
          <MessageTextIcon />
          <span className="font-medium text-lg leading-6">
            Latest comments:
          </span>
        </div>
        <RedirectBtn to="/comments" />
      </div>
      <div className="grid gap-4 max-h-106.5 overflow-y-scroll hide-scrollbar">
        {isLoading ? (
          <Loading />
        ) : (
          comments.map((comment) => (
            <LastCommentsCard
              key={comment.id}
              comment={comment}
              openModal={() => handleOpenModal(comment)}
            />
          ))
        )}
      </div>
      <CommentModal
        modalIsOpen={commentModalIsOpen}
        comment={selectedComment}
        onClose={() => setCommentModalIsOpen(false)}
      />
    </div>
  );
};

export default LastComments;
