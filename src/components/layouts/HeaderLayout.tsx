import Profile from "../../assets/images/profile.png";
import LogoutIcon from "../icons/LogoutIcon";

const HeaderLayout = () => {
  return (
    // Header section
    <div className="w-full bg-primary-dark sticky top-0">
      <div className="container flex items-center justify-between px-10 py-2.5">
        {/* User Part  */}
        <div className="flex gap-2 items-center w-62.5 bg-white rounded-sm py-2 px-5">
          <img
            src={Profile}
            className="rounded-[50%] w-8.75 h-8.75 border border-primary-dark"
            alt=""
          />
          <span className="text-primary-light font-medium text-lg ">
            robert T-800
          </span>
        </div>
        {/* Logout btn  */}
        <button className="flex gap-1 justify-center items-center bg-white rounded-sm  py-2 px-5">
          <span className="text-primary-light font-medium text-lg ">
            logout
          </span>
          <LogoutIcon />
        </button>
      </div>
    </div>
  );
};

export default HeaderLayout;
