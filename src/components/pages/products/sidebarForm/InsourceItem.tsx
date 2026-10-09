import type { InsourceSidebarInterface } from "../../../../services/interface/ProductInterface";
interface PropsInterface {
  sidebar: InsourceSidebarInterface;
}
const InsourceItem = ({ sidebar }: PropsInterface) => {
  return (
    <div className="flex items-center justify-center gap-5">
      {/* Insource Image part  */}
      <div className="w-53.75 h-30 rounded-md overflow-hidden bg-primary-dark">
        <img
          src={sidebar.file?.file}
          className="w-full h-full object-contain"
        />
      </div>
      {/* Insource title and link part  */}
      <div className="grid gap-2.5">
        <span className="font-medium text-md leading-6 text-text-black">
          Title: {sidebar.title}
        </span>
        <span className="font-medium text-md leading-6 text-text-black">
          Link:
          <a href={sidebar.link} target="_blank">
            {sidebar.link}
          </a>
        </span>
      </div>
    </div>
  );
};

export default InsourceItem;
