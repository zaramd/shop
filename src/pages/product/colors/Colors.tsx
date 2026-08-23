import PageTitle from "../../../components/pages/PageTitle";
import ColorsSquaresIcon from "../../../components/icons/ColorsSquaresIcon";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import MainCard from "../../../components/card/MainCard";
import DeleteBtn from "../../../components/formComponent/btn/DeleteBtn";
import SearchInputWithBtn from "../../../components/formComponent/SearchInputWithBtn";
import TableLayout from "../../../components/layouts/table/TableLayout";
import TableRowLayout from "../../../components/layouts/table/TableRowLayout";
import {
  useDeleteColor,
  useGetColors,
} from "../../../services/query/colors/ColorsQuery";
import { useState } from "react";
import Pagination from "../../../components/pages/Pagination";
import { EditIcon } from "../../../components/icons/EditIcon";
import TrashIcon from "../../../components/icons/TrashIcon";
import type { ColorInterface } from "../../../services/interface/ColorInterface";
import { DeleteConfirmModal } from "../../../components/modal/DeleteConfirmModal";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";

const Colors = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const headerItems = ["icon", "name", "product counts", ""];
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { mutate, isPending } = useDeleteColor();
  const [search, setSearch] = useState<string>("");
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [selectedColor, setSelectedColor] = useState<ColorInterface | null>(
    null,
  );
  const [selectedColors, setSelectedColors] = useState<ColorInterface[]>([]);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const { data, isLoading } = useGetColors({ page: currentPage, search });
  const paginationDetail = data?.meta;
  const colors = data?.data ?? [];
  const totalPages = !!paginationDetail?.total
    ? Math.ceil(paginationDetail?.total / paginationDetail.per_page)
    : 0;

  const handleSerch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleIsSelected = (color: ColorInterface, isSelected: boolean) => {
    setSelectedColors((prev) => prev.filter((item) => item.id !== color.id));
    if (isSelected) setSelectedColors((prev) => [...prev, color]);
  };

  const handleSelectAll = (isSelected: boolean) => {
    setIsAllSelected(isSelected);
    if (isSelected) setSelectedColors(colors);
    if (!isSelected) setSelectedColors([]);
  };

  const openDeleteModal = (color: ColorInterface) => {
    setSelectedColor((prev) => color);
    setDeleteModal(true);
  };
  const closeDeleteModal = () => {
    setSelectedColor(null);
    setDeleteModal(false);
  };

  const handleDelete = () => {
    if (selectedColors.length) {
      // TODO: implements multiple delete
    }
    if (selectedColor) {
      mutate(selectedColor.id, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: ["colors"],
          });
          setDeleteModal(false);
          setSelectedColor(null);
        },
      });
    }
  };

  return (
    <section className="grid gap-2.5">
      <PageTitle
        icon={<ColorsSquaresIcon />}
        title="All colors"
        to="/products/colors/create"
        btnIcon={<AddSquareIcon />}
        btnTitle="Add new color"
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
            isDisabled={!selectedColors.length}
            handleClick={() => setDeleteModal(true)}
          />
          <SearchInputWithBtn
            customClass="w-full"
            placeholderTitle="search in products"
            setSearchValue={(value) => handleSerch(value)}
          />
        </div>
      </MainCard>
      <div className="grid gap-4">
        <TableLayout
          headerItems={headerItems}
          isLoading={isLoading}
          noDataExist={!colors.length}
          notExistBodyTitle="No products found."
        >
          {colors.map((color, index) => (
            <TableRowLayout
              key={index}
              gridColsCount={4}
              isSelectedDefaultValue={isAllSelected}
              handleIsSelected={(isSelected) =>
                handleIsSelected(color, isSelected)
              }
            >
              <div className="w-8.5 h-8.5">
                <img
                  className=" w-8.5 h-8.5 rounded-lg border-2 border-main-secondary"
                  src={color.media.icon.file}
                />
              </div>
              <div>{color.name_en}</div>
              <div>{color.products_count}</div>
              <div className="flex gap-2 items-center justify-center">
                {/* Edit Btn  */}
                <button
                  onClick={() => navigate(`edit/${color.id}`)}
                  className="text-primary-dark tarnsition-all hover:text-primary-light"
                >
                  <EditIcon />
                </button>
                {/* Delete Btn  */}
                <button
                  onClick={() => openDeleteModal(color)}
                  className="text-red transotion-all hover:text-red-hover"
                >
                  <TrashIcon />
                </button>
              </div>
            </TableRowLayout>
          ))}
        </TableLayout>
        {!!colors.length && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
      <DeleteConfirmModal
        title={
          selectedColor
            ? selectedColor.name_en
            : selectedColors.map((item) => item.name_en).join(", ")
        }
        modalIsOpen={deleteModal}
        onCloseDeleteModal={closeDeleteModal}
        onDelete={handleDelete}
        isLoading={isPending}
      />
    </section>
  );
};

export default Colors;
