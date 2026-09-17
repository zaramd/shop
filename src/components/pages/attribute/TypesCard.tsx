import { useState } from "react";
import type {
  AttributeType,
  CreateAttributeOptionsInterface,
} from "../../../services/interface/AttributeInterface";
import CheckBox from "../../formComponent/input/CheckBox";
import { AnimatePresence, motion } from "motion/react";
import MainCard from "../../card/MainCard";
import ActionBtn from "../../formComponent/btn/ActionBtn";
import AddSquareIcon from "../../icons/AddSquareIcon";
import OptionCard from "./OptionCard";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useFormikContext } from "formik";

interface PropsInterface {
  type: AttributeType;
  isFilter?: boolean;
  defaultOptions?: CreateAttributeOptionsInterface[];
}
const TypesCard = ({ type, isFilter, defaultOptions }: PropsInterface) => {
  const { setFieldValue } = useFormikContext();
  const [options, setOptions] = useState<CreateAttributeOptionsInterface[]>(
    defaultOptions ?? [],
  );
  const [option, setOption] = useState<string>("");
  const showIsFilter = type !== "TEXT";
  const isBooleanType = type == "BOOLEAN";
  const isTextType = type == "TEXT";
  const isShowOptions = type == "MULTIPLE_OPTION" || type == "SINGLE_OPTION";
  const sensors = useSensors(useSensor(PointerSensor));

  const handelSetOptions = (options: CreateAttributeOptionsInterface[]) => {
    const updated = options.map((option) => ({
      name_fa: option.name_fa,
      name_en: option.name_en,
      priority: option.priority,
    }));
    setFieldValue("options", updated);
  };

  const handleIsFilter = (isSelected: Boolean) => {
    setFieldValue("is_filter", isSelected);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setOptions((prev) => {
      const oldIndex = prev.findIndex((item) => item.id === active.id);
      const newIndex = prev.findIndex((item) => item.id === over.id);

      const reordered = arrayMove(prev, oldIndex, newIndex);

      // calculate priority again
      const withUpdatedPriority = reordered.map((item, index) => ({
        ...item,
        priority: (index + 1) * 100,
      }));

      handelSetOptions(withUpdatedPriority);
      return withUpdatedPriority;
    });
  };

  const addOption = () => {
    if (!option) return;
    const newOption: CreateAttributeOptionsInterface = {
      id: Date.now(),
      name_en: option,
      name_fa: option,
      priority: (options.length + 1) * 100,
    };
    const updated = [...options, newOption];
    setOptions(updated);
    setOption("");
    handelSetOptions(updated);
  };

  const deleteOption = (id: UniqueIdentifier) => {
    const updated = options.filter((item) => item.id !== id);
    setOptions(updated);
    handelSetOptions(updated);
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={type}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="grid gap-5 p-3.75 bg-white rounded-lg mb-2.5">
          {isBooleanType && (
            <span>
              Important: Single mode data can be specified at product definition
              time.
            </span>
          )}
          {isTextType && (
            <span>
              Important: Text data can be specified at product definition time.
            </span>
          )}
          {showIsFilter && (
            <CheckBox
              isSelectedDefaultValue={isFilter}
              handleIsSelected={(isSelected) => handleIsFilter(isSelected)}
            >
              <span className="font-medium text-md leading-4.5 text-text-black">
                Define this feature as a filter
              </span>
            </CheckBox>
          )}
          {isShowOptions && (
            <MainCard>
              <div className="w-full grid gap-2.5">
                <div className="flex gap-5">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => setOption(e.target.value)}
                    className="appearance-none w-full bg-white rounded-lg p-3.75"
                    placeholder="enter data"
                  />
                  <ActionBtn
                    isDark={true}
                    title="Add data"
                    icon={<AddSquareIcon />}
                    onclick={addOption}
                  />
                </div>
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={options.map((o) => o.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="flex flex-col gap-2.5">
                      {options.map((option) => (
                        <OptionCard
                          key={option.id}
                          option={option}
                          onDelete={(id) => deleteOption(id)}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              </div>
            </MainCard>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default TypesCard;
