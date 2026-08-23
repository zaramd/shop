import { useState } from "react";
import MainCard from "../../../components/card/MainCard";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import ReceiptItemIcon from "../../../components/icons/ReceiptItemIcon";
import PageTitle from "../../../components/pages/PageTitle";
import type { AttributeInterface } from "../../../services/interface/AttributeInterface";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import {
  useDeleteAttribute,
  useGetAttributes,
} from "../../../services/query/attributes/AttributesQuery";
import DeleteBtn from "../../../components/formComponent/btn/DeleteBtn";
import SearchInputWithBtn from "../../../components/formComponent/SearchInputWithBtn";
import TableLayout from "../../../components/layouts/table/TableLayout";
import TableRowLayout from "../../../components/layouts/table/TableRowLayout";
import { EditIcon } from "../../../components/icons/EditIcon";
import TrashIcon from "../../../components/icons/TrashIcon";
import Pagination from "../../../components/pages/Pagination";
import { DeleteConfirmModal } from "../../../components/modal/DeleteConfirmModal";
import FilterCard from "../../../components/pages/filter/FilterCard";
import CategoryFilter from "../../../components/pages/filter/CategoryFilter";
import type { CategoryInterface } from "../../../services/interface/CategoryInterface";

const Attributes = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const headerItems = [
    "Attribute name",
    "Icon",
    "Mother's leader",
    "Product Counts",
    "",
  ];
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { mutate, isPending } = useDeleteAttribute();
  const [search, setSearch] = useState<string>("");
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [selectedAttribute, setSelectedAttribute] =
    useState<AttributeInterface | null>(null);
  const [selectedAttributes, setSelectedAttributes] = useState<
    AttributeInterface[]
  >([]);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([]);
  const { data, isLoading } = useGetAttributes({
    page: currentPage,
    search,
    category_ids: selectedCategoryIds,
  });
  const paginationDetail = data?.meta;
  const attributes = data?.data ?? [];
  const totalPages = !!paginationDetail?.total
    ? Math.ceil(paginationDetail?.total / paginationDetail.per_page)
    : 0;

  const handleSerch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleIsSelected = (
    attribute: AttributeInterface,
    isSelected: boolean,
  ) => {
    setSelectedAttributes((prev) =>
      prev.filter((item) => item.id !== attribute.id),
    );
    if (isSelected) setSelectedAttributes((prev) => [...prev, attribute]);
  };

  const handleSelectAll = (isSelected: boolean) => {
    setIsAllSelected(isSelected);
    if (isSelected) setSelectedAttributes(attributes);
    if (!isSelected) setSelectedAttributes([]);
  };

  const openDeleteModal = (attribute: AttributeInterface) => {
    setSelectedAttribute(() => attribute);
    setDeleteModal(true);
  };

  const closeDeleteModal = () => {
    setSelectedAttribute(null);
    setDeleteModal(false);
  };

  const handleDelete = () => {
    if (selectedAttributes.length) {
      // TODO: implements multiple delete
    }
    if (selectedAttribute) {
      mutate(selectedAttribute.id, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: ["attributes"],
          });
          setDeleteModal(false);
          setSelectedAttribute(null);
        },
      });
    }
  };

  const toggleSelectCategory = (selectedCatedory: CategoryInterface) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(selectedCatedory.id)
        ? prev.filter((i) => i !== selectedCatedory.id)
        : [...prev, selectedCatedory.id],
    );
  };

  return (
    <section className="grid gap-2.5">
      <PageTitle
        icon={<ReceiptItemIcon />}
        title="Product Features"
        to="/products/attributes/create"
        btnIcon={<AddSquareIcon />}
        btnTitle="Add new attribute"
      />
      {/* Action header part  */}
      <MainCard>
        <div className="w-full flex gap-5 items-center justify-between">
          {/* select all  */}
          <div className="flex gap-1 item-center">
            <input
              onChange={(e) => handleSelectAll(e.target.checked)}
              type="checkbox"
              className="w-4.75 h-4.75 rounded-xs border  border-text-black"
            />
            <span className="font-medium text-sm leading-5.25 whitespace-nowrap">
              Select all
            </span>
          </div>
          <DeleteBtn
            isDisabled={!selectedAttributes.length}
            handleClick={() => setDeleteModal(true)}
          />
          <SearchInputWithBtn
            customClass="w-full"
            placeholderTitle="search in attributes"
            setSearchValue={(value) => handleSerch(value)}
          />
        </div>
      </MainCard>
      <div className="grid gap-4 grid-cols-8">
        <div className="col-span-6 grid gap-4">
          <TableLayout
            headerItems={headerItems}
            isLoading={isLoading}
            noDataExist={!attributes.length}
            notExistBodyTitle="No products found."
          >
            {attributes.map((attribute, index) => (
              <TableRowLayout
                key={index}
                gridColsCount={5}
                isSelectedDefaultValue={isAllSelected}
                handleIsSelected={(isSelected) =>
                  handleIsSelected(attribute, isSelected)
                }
              >
                <div>
                  <span className="font-medium text-sm leading-5.25">
                    {attribute.name}
                  </span>
                </div>

                <div className="w-8.5 h-8.5">
                  <img src={attribute.media.icon?.file} alt={attribute.name} />
                </div>
                <div>
                  <span className="font-medium text-sm leading-5.25">
                    {attribute.categories[0]?.name}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-sm leading-5.25">
                    {attribute.products_count}
                  </span>
                </div>
                <div className="flex gap-2 items-center justify-center">
                  {/* Edit Btn  */}
                  <button
                    onClick={() => navigate(`edit/${attribute.id}`)}
                    className="text-primary-dark tarnsition-all hover:text-primary-light"
                  >
                    <EditIcon />
                  </button>
                  {/* Delete Btn  */}
                  <button
                    onClick={() => openDeleteModal(attribute)}
                    className="text-red transotion-all hover:text-red-hover"
                  >
                    <TrashIcon />
                  </button>
                </div>
              </TableRowLayout>
            ))}
          </TableLayout>
          {!!attributes.length && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
        <FilterCard>
          <CategoryFilter
            selectedIds={selectedCategoryIds}
            onToggle={(selectedCatedory) =>
              toggleSelectCategory(selectedCatedory)
            }
          />
        </FilterCard>
      </div>
      <DeleteConfirmModal
        title={
          selectedAttribute
            ? selectedAttribute.name
            : selectedAttributes.map((item) => item.name).join(", ")
        }
        modalIsOpen={deleteModal}
        onCloseDeleteModal={closeDeleteModal}
        onDelete={handleDelete}
        isLoading={isPending}
      />
    </section>
  );
};

export default Attributes;
