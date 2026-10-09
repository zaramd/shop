import { useEffect, useState } from "react";
import { useFeatureData } from "../../../../services/query/data/DataQuery";
import type { FeatureSummaryInterface } from "../../../../services/interface/FeatureInterface";
import SearchInput from "../../../formComponent/input/SearchInput";
import { useField, useFormikContext } from "formik";
import SelectedFeatureCard from "./SelectedFeatureCard";
import {
  closestCenter,
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { AnimatePresence, motion } from "motion/react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";
import type { CreateProductStepGeneralAttributesInterface } from "../../../../services/interface/ProductInterface";

interface PropsInterface {
  error?: string;
}
const FeatureFormInput = ({ error }: PropsInterface) => {
  const [field, , helpers] = useField("feature_ids");

  const { data, isLoading } = useFeatureData();
  const features = data ?? [];
  const [filteredFeatures, setFilteredFeatures] = useState<
    FeatureSummaryInterface[]
  >(features ?? []);
  const [selectedFeatures, setSelectedfeatures] = useState<
    (FeatureSummaryInterface & { priority: number })[]
  >(
    features
      .filter((feature) => field.value.includes(feature.id))
      .map((feater, index) => ({
        ...feater,
        priority: index * 100,
      })),
  );
  const sensors = useSensors(useSensor(PointerSensor));
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;
  const { values } =
    useFormikContext<CreateProductStepGeneralAttributesInterface>();
  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 4,
          productPageValues: {
            feature_ids: values.feature_ids ?? [],
            isCompleted: values.isCompleted ?? false,
          },
        }),
      );
    }
  }, [saveThisStep]);

  useEffect(() => {
    setFilteredFeatures(features);
    setSelectedfeatures(
      features
        .filter((feature) => field.value.includes(feature.id))
        .map((feater, index) => ({
          ...feater,
          priority: index * 100,
        })),
    );
  }, [features]);

  const handleSearch = (data: string) => {
    if (!data) setFilteredFeatures(features);
    setFilteredFeatures(
      features.filter((feature) =>
        feature.name.toLowerCase().includes(data.toLowerCase()),
      ),
    );
  };
  const addFeature = (feature: FeatureSummaryInterface) => {
    let updated = selectedFeatures.filter(
      (selectedFeature) => selectedFeature.id !== feature.id,
    );
    updated = [...updated, { ...feature, priority: updated.length * 100 }];
    setSelectedfeatures(updated);
    helpers.setValue(updated.map((selectedFeature) => selectedFeature.id));
  };
  const removeFeature = (featureId: number) => {
    const updated = selectedFeatures.filter(
      (selectedFeature) => selectedFeature.id !== featureId,
    );
    setSelectedfeatures(updated);
    helpers.setValue(updated.map((selectedFeature) => selectedFeature.id));
  };
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = selectedFeatures.findIndex(
      (item) => item.id === active.id,
    );
    const newIndex = selectedFeatures.findIndex((item) => item.id === over.id);

    const reordered = arrayMove(selectedFeatures, oldIndex, newIndex);

    // calculate priority again
    const withUpdatedPriority = reordered.map((item, index) => ({
      ...item,
      priority: (index + 1) * 100,
    }));

    setSelectedfeatures(withUpdatedPriority);
    helpers.setValue(
      withUpdatedPriority.map((selectedFeature) => selectedFeature.id),
    );
  };
  return (
    <>
      <SearchInput
        customClass="w-full"
        placeholderTitle="search general attribute"
        setSearchValue={(value) => handleSearch(value)}
      />
      <div className="grid grid-cols-2">
        {/* General Attribute Part*/}
        <div className="flex flex-col gap-5 pr-5 border-r-2 border-gray-80 h-[58vh] overflow-y-scroll hide-scrollbar">
          {isLoading && (
            <div className="text-center pt-10 font-medium text-sm leading-5.25 text-text-black">
              loading...
            </div>
          )}
          {!isLoading && !filteredFeatures.length && <div>no data found</div>}
          {!!filteredFeatures.length &&
            filteredFeatures.map((feature) => {
              const isSelected = field.value.includes(feature.id);

              return (
                <button
                  type="button"
                  key={feature.id}
                  onClick={() => addFeature(feature)}
                  disabled={isSelected}
                  className={`flex gap-1.5 items-center justify-center w-full py-2.5 px-3.75 rounded-lg transition-all hover:bg-gray-95 disabled:cursor-not-allowed! ${isSelected ? "bg-primary-light text-white hover:bg-primary-primary" : "bg-white text-text-black"}`}
                >
                  <img className="w-6 h-6" src={feature.media.icon.file} />
                  <span className="font-normal text-sm leading-5.25">
                    {feature.name}
                  </span>
                </button>
              );
            })}
        </div>
        {/* selected General Attribute Part*/}
        <AnimatePresence mode="wait">
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={selectedFeatures.map((f) => f.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="flex flex-col gap-5 pl-5 h-[58vh] overflow-y-scroll hide-scrollbar">
                  {selectedFeatures.map((feature) => {
                    return (
                      <SelectedFeatureCard
                        key={feature.id}
                        selectedFeature={feature}
                        onRemoveFeature={(featureId) =>
                          removeFeature(featureId)
                        }
                      />
                    );
                  })}
                </div>
              </SortableContext>
            </DndContext>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="min-h-6 text-left">
        <span className="text-red text-sm">{!!error && error}</span>
      </div>
    </>
  );
};

export default FeatureFormInput;
