import React from "react";

const Btn = ({ titel }: { titel: string }) => {
  return (
    <button className="rounded-sm p-2.5 bg-primary-primary hover:bg-primary-dark">
      <span className="font-medium text-md leading-6 text-white">{titel}</span>
    </button>
  );
};

export default Btn;
