import React from "react";
import ProfileIcon from "../icons/ProfileIcon";
import EyeIcon from "../icons/EyeIcon";

const LastCommentsCard = () => {
  return (
    <div className="grid gap-3 w-full rounded-lg bg-surface-inside p-4">
      <div className="flex justify-between items-center ">
        <div className="flex gap-1 text-primary-light">
          <ProfileIcon />
          <span className="font-medium text-sm leading-4.5">tom muller:</span>
        </div>
        <div className="flex gap-2">
          <span className="text-primary-light font-normal text-sm leading-4.5">
            18:20
          </span>
          <span className="text-primary-light font-normal text-sm leading-4.5">
            today
          </span>
        </div>
      </div>
      <p className="text-primary-dark font-light text-sm leading-4.5 text-left px-2.5">
        Lorem Ipsum is a fabricated text produced by the printing industry in an
        incomprehensible simplicity, using graphic designers, printers and
        newspaper and magazine texts in columns and rows as required.
      </p>
      <div className="flex justify-between items-center">
        <button className="bg-white rounded-md p-2.5 text-primary-light shadow-btn">
          <EyeIcon />
        </button>
        <div className="bg-white rounded-md py-1.25 px-2.5">
          <span className="font-normal text-primary-primary text-sm leading-4.5">
            Awaiting approval
          </span>
        </div>
      </div>
    </div>
  );
};

export default LastCommentsCard;
