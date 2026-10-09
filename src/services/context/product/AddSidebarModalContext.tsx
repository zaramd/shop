import { createContext, useContext, useState, type ReactNode } from "react";
import AddArticleModal from "../../../components/pages/products/sidebarForm/AddArticleModal";
import type {
  InsourceSidebarInterface,
  OutsourceSidebarInterface,
  SidebarStatus,
} from "../../interface/ProductInterface";
import AddVideoModal from "../../../components/pages/products/sidebarForm/AddVideoModal";
import type { UniqueIdentifier } from "@dnd-kit/core";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";

interface AddSidebarModalContextProps {
  openAddArticleModal: () => void;
  closeAddArticleModal: () => void;
  addInsourceBlog: (sidebar: InsourceSidebarInterface) => void;
  addOutsourceBlog: (blog: OutsourceSidebarInterface) => void;
  openEditModal: (
    sidebar: InsourceSidebarInterface | OutsourceSidebarInterface,
  ) => void;
  editSelectedSidebar: (
    sidebar: InsourceSidebarInterface | OutsourceSidebarInterface,
  ) => void;
  sidebarItems: (InsourceSidebarInterface | OutsourceSidebarInterface)[] | [];
  showAddArticleModal: boolean;
  selectedSidebar: InsourceSidebarInterface | OutsourceSidebarInterface | null;
  openAddVideoModal: () => void;
  closeAddVideoModal: () => void;
  showAddVideoModal: boolean;
  addvideo: (
    data: InsourceSidebarInterface & OutsourceSidebarInterface,
  ) => void;
  handleStatus: (sidebarId: UniqueIdentifier, status: SidebarStatus) => void;
  reorderSidebarItems: (
    sidebars: (InsourceSidebarInterface | OutsourceSidebarInterface)[] | [],
  ) => void;
}

const AddSidebarModalContext =
  createContext<AddSidebarModalContextProps | null>(null);

export function AddSidebarModalProvider({ children }: { children: ReactNode }) {
  const sidebarStep = 8;
  const defaultSidebar = useSelector(
    (state: RootState) =>
      state.product.productPageValues[sidebarStep]?.sidebars,
  );
  const [showAddArticleModal, setShowAddArticleModal] =
    useState<boolean>(false);
  const [showAddVideoModal, setShowAddVideoModal] = useState<boolean>(false);
  const [sidebarItems, setSidebarItems] = useState<
    (InsourceSidebarInterface | OutsourceSidebarInterface)[] | []
  >(defaultSidebar ?? []);
  const [selectedSidebar, setSelectedSidebar] = useState<
    InsourceSidebarInterface | OutsourceSidebarInterface | null
  >(null);

  const openAddArticleModal = () => {
    setShowAddArticleModal(true);
  };

  const closeAddArticleModal = () => {
    setShowAddArticleModal(false);
  };

  const addInsourceBlog = (sidebar: InsourceSidebarInterface) => {
    // const updated = sidebarItems.filter((sidebarItem) => {
    //   if (sidebarItem.type === "VIDEO" || sidebarItem.source === "OUTSOURCE") {
    //     return true;
    //   }
    //   if (sidebar.type == "BLOG" && "item" in sidebar) {
    //     return sidebar?.title !== sidebar.title;
    //   }
    //   return true;
    // });

    setSidebarItems([...sidebarItems, sidebar]);
    closeAddArticleModal();
  };

  const addOutsourceBlog = (blog: OutsourceSidebarInterface) => {
    const priority = (sidebarItems.length + 1) * 100;
    // const updated = sidebarItems.filter((sidebar) => {
    //   if (sidebar.type === "VIDEO" || sidebar.source === "INSOURCE") {
    //     return true;
    //   }
    //   if (sidebar.type == "BLOG" && "link" in sidebar) {
    //     return sidebar.link !== blog.link;
    //   }
    //   return true;
    // });

    setSidebarItems([
      ...sidebarItems,
      {
        ...blog,
        priority,
      },
    ]);
    closeAddArticleModal();
  };
  const openEditModal = (
    sidebar: InsourceSidebarInterface | OutsourceSidebarInterface,
  ) => {
    setSelectedSidebar(sidebar);
    if (sidebar.type == "BLOG") openAddArticleModal();
    if (sidebar.type == "VIDEO") openAddVideoModal();
  };
  const editSelectedSidebar = (
    sidebar: InsourceSidebarInterface | OutsourceSidebarInterface,
  ) => {
    const updated = sidebarItems.map((item) => {
      if (item.id === selectedSidebar?.id)
        return {
          ...sidebar,
          id: item.id,
          priority: item.priority,
        };
      return item;
    });
    setSidebarItems(updated);
    setSelectedSidebar(null);
    sidebar.type == "BLOG" ? closeAddArticleModal() : closeAddVideoModal();
  };

  const openAddVideoModal = () => {
    setShowAddVideoModal(true);
  };
  const closeAddVideoModal = () => {
    setShowAddVideoModal(false);
  };

  const addvideo = (
    data: InsourceSidebarInterface & OutsourceSidebarInterface,
  ) => {
    const basePriority = (sidebarItems.length + 1) * 100;

    const newItem: InsourceSidebarInterface | OutsourceSidebarInterface =
      data.source === "INSOURCE"
        ? {
            id: data.id,
            priority: basePriority,
            item_id: data.file.id,
            source: data.source,
            title: data.title,
            type: data.type,
            status: data.status,
            file: data.file,
            link: data.file?.file ?? "",
          }
        : {
            id: data.id,
            priority: basePriority,
            source: data.source,
            title: data.title,
            type: data.type,
            status: data.status,
            poster: data.poster,
            poster_id: data.poster_id,
            summary: data.summary,
            link: data.link,
          };

    setSidebarItems((prev) => [...prev, newItem]);
    closeAddVideoModal();
  };

  const handleStatus = (sidebarId: UniqueIdentifier, status: SidebarStatus) => {
    const updated = sidebarItems.map((item) => {
      if (item.id === sidebarId) {
        return {
          ...item,
          status,
        };
      }
      return item;
    });

    setSidebarItems(updated);
  };

  const reorderSidebarItems = (
    sidebars: (InsourceSidebarInterface | OutsourceSidebarInterface)[] | [],
  ) => {
    setSidebarItems(sidebars);
  };

  return (
    <AddSidebarModalContext.Provider
      value={{
        openAddArticleModal,
        closeAddArticleModal,
        sidebarItems,
        addInsourceBlog,
        showAddArticleModal,
        addOutsourceBlog,
        openEditModal,
        selectedSidebar,
        editSelectedSidebar,
        openAddVideoModal,
        closeAddVideoModal,
        showAddVideoModal,
        addvideo,
        handleStatus,
        reorderSidebarItems,
      }}
    >
      {children}
      {showAddArticleModal && <AddArticleModal />}
      {showAddVideoModal && <AddVideoModal />}
    </AddSidebarModalContext.Provider>
  );
}

export function useAddSidebarModal() {
  const context = useContext(AddSidebarModalContext);
  if (!context) {
    throw new Error("please use all function in AddSidebarModalProvider");
  }
  return context;
}
