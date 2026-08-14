import UserSearchIcon from "../icons/UserSearchIcon";

const NotificationsCard = () => {
  return (
    <div className="flex items-center justify-between bg-white rounded-md ">
      <p className="font-normal text-md leading-4.5  px-4.5 text-primary-light">
        Request to withdraw from wallet in the amount of 30$
      </p>
      <div className="flex gap-2 items-center justify-center py-3.75 px-4.5 text-white bg-primary-light rounded-tr-md rounded-br-md">
        <UserSearchIcon />
        <span className="font-medium text-sm leading-5.25 ">Profile</span>
      </div>
    </div>
  );
};

export default NotificationsCard;
