import React from "react";
import MessageTextIcon from "../../icons/MessageTextIcon";
import RedirectBtn from "../../formComponent/btn/RedirectBtn";
import LastCommentsCard from "../../card/LastCommentsCard";

const LastComments = () => {
  return (
    <div className="grid">
      <div className="flex justify-between items-center py-1.5">
        <div className="flex gap-1 items-center text-primary-light">
          <MessageTextIcon />
          <span className="font-medium text-lg leading-6">
            Latest comments:
          </span>
        </div>
        <RedirectBtn to="/" />
      </div>
      <div className="grid gap-4 max-h-106.5 overflow-y-scroll hide-scrollbar">
        {[...Array(6)].map((_, index) => (
          <LastCommentsCard key={index} />
        ))}
      </div>
    </div>
  );
};

export default LastComments;
