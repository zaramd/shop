import type { OutsourceSidebarInterface } from "../../../../services/interface/ProductInterface";

interface PropsInterface {
  sidebar: OutsourceSidebarInterface;
}
const OutsourceItem = ({ sidebar }: PropsInterface) => {
  return (
    <div className="flex items-center justify-center gap-5">
      {/* Image part  */}
      <div className="w-53.75 h-30 rounded-md overflow-hidden bg-primary-dark">
        <img
          src={sidebar.poster?.file}
          className="w-full h-full object-contain"
        />
      </div>
      {/* Title and Link part  */}
      <div className="grid gap-2.5">
        <span className="font-medium text-md leading-6 text-text-black">
          Title: {sidebar.title}
        </span>
        <span className="font-medium text-md leading-6 text-text-black truncate">
          Link:
          {sidebar.type == "VIDEO" ? (
            <a href={sidebar.poster?.file} target="_blank">
              {sidebar.link}
            </a>
          ) : (
            <a href={sidebar?.link ?? ""} target="_blank">
              {sidebar.link}
            </a>
          )}
        </span>
      </div>
    </div>
  );
};

export default OutsourceItem;
