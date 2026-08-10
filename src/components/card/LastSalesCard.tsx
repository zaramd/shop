import ClockIcon from "../icons/ClockIcon";
import NotificationStatusIcon from "../icons/NotificationStatusIcon";
import ProfileIcon from "../icons/ProfileIcon";
import MainCard from "./MainCard";

const LastSalesCard = () => {
  return (
    <MainCard>
      <div className="grid grid-cols-2 gap-4">
        {/* Title Part  */}
        <div className="grid gap-2">
          <span className="font-light text-sm leading-4.5 text-primary-primary ">
            #329849
          </span>
          <p className="font-medium text-sm leading-5 text-left text-primary-light">
            Xiaomi 11t pro 5g mobile phone 256 RAM 8
          </p>
        </div>
        <div className="grid gap-2 border-l-2 border-gray-80 pl-4 ">
          <div className="flex gap-2">
            <span className="text-primary-dark">
              <ClockIcon />
            </span>
            <span className="text-primary-primary font-normal text-sm leading-4.5">
              18:23
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-primary-dark">
              <ProfileIcon />
            </span>
            <span className="text-primary-primary font-normal text-sm leading-4.5">
              peter Muller
            </span>
          </div>
          <div className="flex gap-2">
            <span className="text-primary-dark">
              <NotificationStatusIcon />
            </span>
            <span className="text-primary-primary font-normal text-sm leading-4.5">
              Preparing
            </span>
          </div>
        </div>
      </div>
    </MainCard>
  );
};

export default LastSalesCard;
