import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useDeleteGuarantee, useGetGuarantees } from "../../../services/query/guarantees/GuaranteesQuery";
import type { GuaranteeInterface } from "../../../services/interface/GuaranteeInterface";
import PageTitle from "../../../components/pages/PageTitle";
import AddSquareIcon from "../../../components/icons/AddSquareIcon";
import MainCard from "../../../components/card/MainCard";
import DeleteBtn from "../../../components/formComponent/btn/DeleteBtn";
import TableLayout from "../../../components/layouts/table/TableLayout";
import TableRowLayout from "../../../components/layouts/table/TableRowLayout";
import EditIconBtn from "../../../components/formComponent/btn/EditIconBtn";
import DeleteIconBtn from "../../../components/formComponent/btn/DeleteIconBtn";
import Pagination from "../../../components/pages/Pagination";
import DeleteConfirmModal from "../../../components/modal/DeleteConfirmModal";
import MedalIcon from "../../../components/icons/MedalIcon";
import SearchInputWithBtn from "../../../components/formComponent/input/SearchInputWithBtn";

const Guarantees = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const headerItems = ["Name", "product counts", ""];
    const [currentPage, setCurrentPage] = useState<number>(1);
    const { mutate, isPending } = useDeleteGuarantee();
    const [search, setSearch] = useState<string>("");
    const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
    const [selectedGuarantee, setSelectedGuarantee] = useState<GuaranteeInterface | null>(
        null,
    );
    const [selectedGuarantees, setSelectedGuarantees] = useState<GuaranteeInterface[]>([]);
    const [deleteModal, setDeleteModal] = useState<boolean>(false);
    const { data, isLoading } = useGetGuarantees({ page: currentPage, search });
    const paginationDetail = data?.meta;
    const guarantees = data?.data ?? [];

    const handleSerch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleIsSelected = (guarantee: GuaranteeInterface, isSelected: boolean) => {
        setSelectedGuarantees((prev) => prev.filter((item) => item.id !== guarantee.id));
        if (isSelected) setSelectedGuarantees((prev) => [...prev, guarantee]);
    };

    const handleSelectAll = (isSelected: boolean) => {
        setIsAllSelected(isSelected);
        if (isSelected) setSelectedGuarantees(guarantees);
        if (!isSelected) setSelectedGuarantees([]);
    };

    const openDeleteModal = (guarantee: GuaranteeInterface) => {
        setSelectedGuarantee((prev) => guarantee);
        setDeleteModal(true);
    };
    const closeDeleteModal = () => {
        setSelectedGuarantee(null);
        setDeleteModal(false);
    };
    const handleDelete = () => {
        if (selectedGuarantees.length) {
            // TODO: implements multiple delete
        }
        if (selectedGuarantee) {
            mutate(selectedGuarantee.id, {
                onSuccess() {
                    queryClient.invalidateQueries({
                        queryKey: ["guarantees"],
                    });
                    setDeleteModal(false);
                    setSelectedGuarantee(null);
                },
            });
        }
    };


    return (
        <section className="grid gap-2.5">
            <PageTitle
                icon={<MedalIcon />}
                title="All Guarantees"
                to="/products/guarantees/create"
                btnIcon={<AddSquareIcon />}
                btnTitle="Add new Guarantee"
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
                        isDisabled={!selectedGuarantees.length}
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
                    noDataExist={!guarantees.length}
                    notExistBodyTitle="No Guarantees found."
                >
                    {guarantees.map((guarantee, index) => (
                        <TableRowLayout
                            key={index}
                            gridColsCount={3}
                            isSelectedDefaultValue={isAllSelected}
                            handleIsSelected={(isSelected) =>
                                handleIsSelected(guarantee, isSelected)
                            }
                        >
                            <div>{guarantee.name}</div>
                            <div>{guarantee.products_count}</div>
                            <div className="flex gap-2 items-center justify-center">
                                {/* Edit Btn  */}
                                <EditIconBtn
                                    handleOnClick={() => navigate(`edit/${guarantee.id}`)}
                                />
                                {/* Delete Btn  */}
                                <DeleteIconBtn handleOnClick={() => openDeleteModal(guarantee)} />
                            </div>
                        </TableRowLayout>
                    ))}
                </TableLayout>
                {!!guarantees.length && (
                    <Pagination
                        currentPage={currentPage}
                        paginationDetail={paginationDetail}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
            <DeleteConfirmModal
                title={
                    selectedGuarantee
                        ? selectedGuarantee.name
                        : selectedGuarantees.map((item) => item.name).join(", ")
                }
                modalIsOpen={deleteModal}
                onCloseDeleteModal={closeDeleteModal}
                onDelete={handleDelete}
                isLoading={isPending}
            />
        </section>
    )
}

export default Guarantees