import SidebarItem from "./SidebarItem";
import { useAddSidebarModal } from "../../../../services/context/product/AddSidebarModalContext";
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
import { useFormikContext } from "formik";
import type { CreateProductStepSidebarInterface } from "../../../../services/interface/ProductInterface";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../../services/store";
import { useEffect } from "react";
import { setProductPageValues } from "../../../../services/store/product/ProductSlice";

const SidebarItems = () => {
  const { sidebarItems, reorderSidebarItems } = useAddSidebarModal();
  const sensors = useSensors(useSensor(PointerSensor));
  const { values } = useFormikContext<CreateProductStepSidebarInterface>();
  const dispatch = useDispatch();
  const productState = useSelector((state: RootState) => state.product);
  const saveThisStep = productState.saveThisStep;

  useEffect(() => {
    if (saveThisStep) {
      dispatch(
        setProductPageValues({
          step: 8,
          productPageValues: {
            sidebars: sidebarItems ?? [],
            isCompleted: values.isCompleted ?? false,
          },
        }),
      );
    }
  }, [saveThisStep]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = sidebarItems.findIndex((item) => item.id === active.id);
    const newIndex = sidebarItems.findIndex((item) => item.id === over.id);

    const reordered = arrayMove(sidebarItems, oldIndex, newIndex);

    // calculate priority again
    const withUpdatedPriority = reordered.map((item, index) => ({
      ...item,
      priority: (index + 1) * 100,
    }));
    reorderSidebarItems(withUpdatedPriority);
  };
  return (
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
            items={sidebarItems.map((sidebar) => sidebar.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col content-start gap-5 flex-1">
              {sidebarItems.map((sidebar, index) => (
                <SidebarItem key={index} sidebar={sidebar} index={index} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </motion.div>
    </AnimatePresence>
  );
};

export default SidebarItems;
