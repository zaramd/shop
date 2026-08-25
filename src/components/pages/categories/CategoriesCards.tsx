import TableCategoryRowLayout from "../../../components/pages/categories/TableCategoryRowLayout";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { CategoryAllDataInterface } from "../../../services/interface/CategoryInterface";
import { useState } from "react";

interface PropsInterface {
  categories: CategoryAllDataInterface[];
  isAllSelected: boolean;
  handleIsSelected: (
    category: CategoryAllDataInterface,
    isSelected: boolean,
  ) => void;
}

const CategoriesCards = ({
  categories,
  isAllSelected,
  handleIsSelected,
}: PropsInterface) => {
  const sensors = useSensors(useSensor(PointerSensor));
  const [reorderedCategories, setReorderedCategories] =
    useState<CategoryAllDataInterface[]>(categories);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setReorderedCategories((prev) => {
      const oldIndex = prev.findIndex((item) => item.id === active.id);
      const newIndex = prev.findIndex((item) => item.id === over.id);

      const reordered = arrayMove(prev, oldIndex, newIndex);

      // calculate priority again
      const withUpdatedPriority = reordered.map((item, index) => ({
        ...item,
        priority: (index + 1) * 100,
      }));

      //TODO send data to backend to update priority
      return withUpdatedPriority;
    });
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={reorderedCategories.map((o) => o.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="w-full grid gap-2.5">
          {reorderedCategories.map((category) => (
            <TableCategoryRowLayout
              key={category.id}
              category={category}
              isSelectedDefaultValue={isAllSelected}
              handleIsSelected={(isSelected) =>
                handleIsSelected(category, isSelected)
              }
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};

export default CategoriesCards;
