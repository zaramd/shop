import RedirectBtn from "../../btn/RedirectBtn";
import NotificationsCard from "../../card/NotificationsCard";
import RssIcon from "../../icons/RssIcon";

const Notifications = () => {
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
      <div className="grid gap-3.75 p-3.75 rounded-lg bg-surface-inside max-h-106.5 overflow-y-scroll hide-scrollbar">
        {[...Array(10)].map((_, index) => (
          <NotificationsCard key={index} />
        ))}
      </div>
    </div>
  );
};

export default Notifications;
