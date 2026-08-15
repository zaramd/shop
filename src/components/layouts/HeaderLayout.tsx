import Profile from "../../assets/images/profile.png";
import LogoutIcon from "../icons/LogoutIcon";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../services/store/user/UserSlice";
import { useNavigate } from "react-router";
import type { AppDispatch, RootState } from "../../services/store";

const HeaderLayout = () => {
  const user = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handelLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    // Header section
    <div className="w-full bg-primary-dark sticky top-0">
      <div className="container flex items-center justify-between px-10 py-2.5">
        {/* User Part  */}
        <div className="flex gap-2 items-center w-62.5 bg-white rounded-sm py-2 px-5">
          <img
            src={user?.img ? user.img : Profile}
            className="rounded-[50%] w-8.75 h-8.75 border-2 border-primary-dark"
            alt=""
          />
          <span className="text-primary-light font-medium text-lg ">
            {user.user?.full_name}
          </span>
        </div>
        {/* Logout btn  */}
        <button
          onClick={() => handelLogout()}
          className="flex gap-1 justify-center items-center bg-white text-primary-light  rounded-sm py-2 px-5 hover:bg-primary-light hover:text-white"
        >
          <span className="font-medium text-lg ">logout</span>
          <LogoutIcon />
        </button>
      </div>
    </div>
  );
};

export default HeaderLayout;
