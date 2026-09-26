import { useSortable } from "@dnd-kit/sortable";
import type { FeatureSummaryInterface } from "../../../../services/interface/FeatureInterface";
import MenuIcon from "../../../icons/MenuIcon";
import CloseCircleIcon from "../../../icons/CloseCircleIcon";
import { CSS } from "@dnd-kit/utilities";

interface PropsInterface {
  selectedFeature: FeatureSummaryInterface & { priority: number };
  onRemoveFeature: (featureId: number) => void;
}

const SelectedFeatureCard = ({
  selectedFeature,
  onRemoveFeature,
}: PropsInterface) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: selectedFeature.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between w-full py-2.5 px-3.75 rounded-lg transition-all hover:bg-gray-95 bg-white text-text-black`}
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab text-text-black"
        type="button"
      >
        <MenuIcon />
      </button>
      <div className="flex gap-1.5 items-center justify-center">
        <img className="w-6 h-6" src={selectedFeature.media.icon.file} />
        <span className="font-normal text-sm leading-5.25">
          {selectedFeature.name}
        </span>
      </div>
      <button type="button" onClick={() => onRemoveFeature(selectedFeature.id)}>
        <span className="text-red">
          <CloseCircleIcon />
        </span>
      </button>
    </div>
  );
};

export default SelectedFeatureCard;
