import { createContext, useContext, useState, type ReactNode } from "react";
import DeleteConfirmModal from "../../components/modal/DeleteConfirmModal";
import { useDeleteCategory } from "../query/categories/CategoriesQuery";
import type { CategoryAllDataInterface } from "../interface/CategoryInterface";
import { useQueryClient } from "@tanstack/react-query";

interface CategoryDeleteContextType {
  openDeleteModal: (category: CategoryAllDataInterface) => void;
  openBulkDeleteModal: (categories: CategoryAllDataInterface[]) => void;
}

const CategoryDeleteContext = createContext<CategoryDeleteContextType | null>(
  null,
);

export function CategoryDeleteProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryAllDataInterface | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<
    CategoryAllDataInterface[]
  >([]);
  const { mutate, isPending } = useDeleteCategory();

  const openDeleteModal = (category: CategoryAllDataInterface) => {
    setSelectedCategory(category);
    setSelectedCategories([]);
    setIsOpen(true);
  };

  const openBulkDeleteModal = (categories: CategoryAllDataInterface[]) => {
    setSelectedCategories(categories);
    setSelectedCategory(null);
    setIsOpen(true);
  };

  const closeDeleteModal = () => {
    setIsOpen(false);
    setSelectedCategory(null);
    setSelectedCategories([]);
  };

  const handleDelete = () => {
    if (selectedCategories.length) {
      // TODO: implements multiple delete
    }
    if (selectedCategory) {
      mutate(selectedCategory.id, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: ["categories"],
          });
          closeDeleteModal();
        },
      });
    }
  };

  return (
    <CategoryDeleteContext.Provider
      value={{ openDeleteModal, openBulkDeleteModal }}
    >
      {children}

      <DeleteConfirmModal
        title={
          selectedCategory
            ? selectedCategory.name
            : selectedCategories.map((item) => item.name).join(", ")
        }
        modalIsOpen={isOpen}
        onCloseDeleteModal={closeDeleteModal}
        onDelete={handleDelete}
        isLoading={isPending}
      />
    </CategoryDeleteContext.Provider>
  );
}

export function useCategoryDelete() {
  const context = useContext(CategoryDeleteContext);

  if (!context) {
    throw new Error(
      "use openDeleteModal and openBulkDeleteModal in CategoryDeleteProvider",
    );
  }

  return context;
}
