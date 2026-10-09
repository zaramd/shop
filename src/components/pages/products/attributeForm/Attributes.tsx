import AddAttributeBtn from "./AddAttributeBtn";
import { useAddAttributeModal } from "../../../../services/context/product/AddAttributeModalContext";
import AddedAttributeCard from "./AddedAttributeCard";
import MainCard from "../../../card/MainCard";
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
import { useEffect } from "react";
import { useFormikContext } from "formik";
import { type CreateProductStepAttributesInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";

const Attributes = () => {
  const { openAddAttributeModal, reorderAddedAttribute, addedAttributes } =
    useAddAttributeModal();
  const mainAttributes = addedAttributes.filter(
    (attribute) => attribute.values.is_main,
  );
  const secondaryAttributes = addedAttributes.filter(
    (attribute) => !attribute.values.is_main,
  );
  const sensors = useSensors(useSensor(PointerSensor));
  const { setFieldValue, values } =
    useFormikContext<CreateProductStepAttributesInterface>();
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;

  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 3,
          productPageValues: {
            attributes: values.attributes ?? [],
            isCompleted: values.isCompleted ?? false,
          },
        }),
      );
    }
  }, [saveThisStep]);

  useEffect(() => {
    setFieldValue("attributes", addedAttributes);
  }, [addedAttributes]);

  const addMainAttribute = () => {
    if (mainAttributes.length >= 7) return;
    openAddAttributeModal(true);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = addedAttributes.findIndex((item) => item.id === active.id);
    const newIndex = addedAttributes.findIndex((item) => item.id === over.id);

    const reordered = arrayMove(addedAttributes, oldIndex, newIndex);

    // calculate priority again
    const withUpdatedPriority = reordered.map((item, index) => ({
      ...item,
      values: {
        ...item.values,
        priority: (index + 1) * 100,
      },
    }));

    reorderAddedAttribute(withUpdatedPriority);
  };
  return (
    <>
      <div className="grid grid-cols-2">
        {/* Main Attributes */}
        <div className="flex flex-col gap-5 pr-5 border-r-2 border-gray-80 h-[68vh]">
          <h3 className="font-medium text-sm text-text-black leading-5.25">
            Main Attributes:
          </h3>
          <div className="grid gap-2.5 rounded-lg bg-white py-5 px-2.5 ">
            <AddAttributeBtn
              title="add main Attribute"
              disabled={mainAttributes.length >= 7}
              onAction={() => addMainAttribute()}
            />
            <span className="font-normal text-xs leading-5.25 text-text-black">
              You can add up to 7 key features.
            </span>
            <AnimatePresence mode="wait">
              <motion.div
                key="main"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {!!mainAttributes.length && (
                  <MainCard>
                    <DndContext
                      sensors={sensors}
                      collisionDetection={closestCenter}
                      onDragEnd={handleDragEnd}
                    >
                      <SortableContext
                        items={mainAttributes.map((att) => att.id)}
                        strategy={verticalListSortingStrategy}
                      >
                        <div className="grid gap-2.5 w-full max-h-146.5 overflow-y-scroll hide-scrollbar">
                          {mainAttributes.map((attribute) => (
                            <AddedAttributeCard
                              key={attribute.id}
                              attribute={attribute}
                            />
                          ))}
                        </div>
                      </SortableContext>
                    </DndContext>
                  </MainCard>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        {/* Secondary Attributes */}
        <div className="flex flex-col gap-5 pl-5">
          <h3 className="font-medium text-sm text-text-black leading-5.25">
            Secondary Attributes:
          </h3>
          <div className="grid gap-2.5 rounded-lg bg-white py-5 px-2.5 ">
            <AddAttributeBtn
              title="add Secondary Attribute"
              onAction={() => openAddAttributeModal(false)}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key="secondary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {!!secondaryAttributes.length && (
                  <MainCard>
                    <DndContext
                      sensors={sensors}
                      collisionDetection={closestCenter}
                      onDragEnd={handleDragEnd}
                    >
                      <SortableContext
                        items={secondaryAttributes.map((att) => att.id)}
                        strategy={verticalListSortingStrategy}
                      >
                        <div className="grid gap-2.5 w-full max-h-146.5 overflow-y-scroll hide-scrollbar">
                          {secondaryAttributes.map((attribute) => (
                            <AddedAttributeCard
                              key={attribute.id}
                              attribute={attribute}
                            />
                          ))}
                        </div>
                      </SortableContext>
                    </DndContext>
                  </MainCard>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </>
  );
};

export default Attributes;
