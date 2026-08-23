import ProfileIcon from "../icons/ProfileIcon";
import EyeIcon from "../icons/EyeIcon";
import MainCard from "./MainCard";
import type { CommentInterface } from "../../services/interface/Interfaces";
import moment from "moment";
import { CommentStatusPretiffier } from "../../helper/Index";

interface PropsInterface {
  comment: CommentInterface;
  openModal: () => void;
}

const LastCommentsCard = ({ comment, openModal }: PropsInterface) => {
  const date = moment(comment.created_at);

  return (
    <MainCard>
      <div className="grid gap-3 w-full">
        <div className="flex justify-between items-center ">
          <div className="flex gap-1 text-primary-light">
            <ProfileIcon />
            <span className="font-medium text-sm leading-4.5">
              {comment.user.full_name}:
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-primary-light font-normal text-sm leading-4.5">
              {date.format("HH:mm")}
            </span>
            <span className="text-primary-light font-normal text-sm leading-4.5">
              {date.calendar(null, {
                sameDay: "[today]",
                lastDay: "[yesterday]",
                lastWeek: "dddd",
                sameElse: "YYYY-MM-DD",
              })}
            </span>
          </div>
        </div>
        <p className="w-full text-primary-dark font-light text-sm leading-4.5 text-left px-2.5">
          {comment.body}
        </p>
        <div className="flex justify-between items-center">
          <button
            onClick={openModal}
            className="bg-white rounded-md p-2.5 text-primary-light shadow-btn transition-all hover:bg-primary-dark hover:text-white"
          >
            <EyeIcon />
          </button>
          <div className="bg-white rounded-md py-1.25 px-2.5">
            <span
              style={{ color: comment.status_info.color }}
              className="font-normal text-sm leading-4.5"
            >
              {CommentStatusPretiffier(comment.status)}
            </span>
          </div>
        </div>
      </div>
    </MainCard>
  );
};

export default LastCommentsCard;
