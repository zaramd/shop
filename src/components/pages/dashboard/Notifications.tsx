import RedirectBtn from "../../formComponent/btn/RedirectBtn";
import MainCard from "../../card/MainCard";
import NotificationsCard from "../../card/NotificationsCard";
import RssIcon from "../../icons/RssIcon";
import { useLatestNotifications } from "../../../services/query/dashboard/DashboardQuery";

const Notifications = () => {
  const { data, isLoading } = useLatestNotifications();

  return (
    <div className="col-span-2">
      <div className="flex justify-between items-center py-1.5">
        <div className="flex gap-1 items-center text-primary-light">
          <RssIcon />
          <span className="font-medium text-lg leading-6">
            User announcements:
          </span>
        </div>
        <RedirectBtn to="/sales" />
      </div>
      <MainCard customClass="grid gap-3.75 max-h-106.5 overflow-y-scroll hide-scrollbar">
        {/* TODO:NOT IMPLEMENTED  */}
        {[...Array(10)].map((_, index) => (
          <NotificationsCard key={index} />
        ))}
      </MainCard>
    </div>
  );
};

export default Notifications;
