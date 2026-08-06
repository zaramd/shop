import { Link } from "react-router";

const RedirectBtn = ({ to }: { to: string }) => {
  return (
    <Link to={to} className="bg-primary-light py-2.5 px-4 rounded-sm hover:bg-primary-primary">
      <span className="text-white font-medium text-sm leading-5.25">show</span>
    </Link>
  );
};

export default RedirectBtn;
