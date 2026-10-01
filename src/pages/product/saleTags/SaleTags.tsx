import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useDeleteSaleTag, useGetSaleTags } from '../../../services/query/saleTags/SaleTagsQuery';
import type { SaleTagInterface } from '../../../services/interface/SaleTagInterface';
import PageTitle from '../../../components/pages/PageTitle';
import TagIcon from '../../../components/icons/TagIcon';
import AddSquareIcon from '../../../components/icons/AddSquareIcon';
import MainCard from '../../../components/card/MainCard';
import DeleteBtn from '../../../components/formComponent/btn/DeleteBtn';
import TableLayout from '../../../components/layouts/table/TableLayout';
import TableRowLayout from '../../../components/layouts/table/TableRowLayout';
import EditIconBtn from '../../../components/formComponent/btn/EditIconBtn';
import DeleteIconBtn from '../../../components/formComponent/btn/DeleteIconBtn';
import Pagination from '../../../components/pages/Pagination';
import DeleteConfirmModal from '../../../components/modal/DeleteConfirmModal';
import SettingIconBtn from '../../../components/formComponent/btn/SettingIconBtn';
import SearchInputWithBtn from '../../../components/formComponent/input/SearchInputWithBtn';

const SaleTags = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const headerItems = ["Tags's Name", "Icon", "Product's Counts", ""];
    const [currentPage, setCurrentPage] = useState<number>(1);
    const { mutate, isPending } = useDeleteSaleTag();
    const [search, setSearch] = useState<string>("");
    const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
    const [selectedSaleTag, setSelectedSaleTag] = useState<SaleTagInterface | null>(
        null,
    );
    const [selectedSaleTags, setSelectedSaleTags] = useState<SaleTagInterface[]>([]);
    const [deleteModal, setDeleteModal] = useState<boolean>(false);
    const { data, isLoading } = useGetSaleTags({ page: currentPage, search });
    const paginationDetail = data?.meta;
    const saleTags = data?.data ?? [];

    const handleSerch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };
    const handleIsSelected = (saleTag: SaleTagInterface, isSelected: boolean) => {
        setSelectedSaleTags((prev) => prev.filter((item) => item.id !== saleTag.id));
        if (isSelected) setSelectedSaleTags((prev) => [...prev, saleTag]);
    };
    const handleSelectAll = (isSelected: boolean) => {
        setIsAllSelected(isSelected);
        if (isSelected) setSelectedSaleTags(saleTags);
        if (!isSelected) setSelectedSaleTags([]);
    };
    const openDeleteModal = (saleTag: SaleTagInterface) => {
        setSelectedSaleTag((prev) => saleTag);
        setDeleteModal(true);
    };
    const closeDeleteModal = () => {
        setSelectedSaleTag(null);
        setDeleteModal(false);
    };
    const handleDelete = () => {
        if (selectedSaleTags.length) {
            // TODO: implements multiple delete
        }
        if (selectedSaleTag) {
            mutate(selectedSaleTag.id, {
                onSuccess() {
                    queryClient.invalidateQueries({
                        queryKey: ["specialSales"],
                    });
                    setDeleteModal(false);
                    setSelectedSaleTag(null);
                },
            });
        }
    };
    return (
        <section className="grid gap-2.5">
            <PageTitle
                icon={<TagIcon />}
                title="All Sale Tags"
                to="/products/sale-tags/create"
                btnIcon={<AddSquareIcon />}
                btnTitle="Add new Sale Tag"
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
                        isDisabled={!selectedSaleTags.length}
                        handleClick={() => setDeleteModal(true)}
                    />
                    <SearchInputWithBtn
                        customClass="w-full"
                        placeholderTitle="search in sale tags"
                        setSearchValue={(value) => handleSerch(value)}
                    />
                </div>
            </MainCard>
            <div className="grid gap-4">
                <TableLayout
                    headerItems={headerItems}
                    isLoading={isLoading}
                    noDataExist={!saleTags.length}
                    notExistBodyTitle="No Tags found."
                >
                    {saleTags.map((saleTag, index) => (
                        <TableRowLayout
                            key={index}
                            gridColsCount={4}
                            isSelectedDefaultValue={isAllSelected}
                            handleIsSelected={(isSelected) =>
                                handleIsSelected(saleTag, isSelected)
                            }
                        >
                            <div>{saleTag.name}</div>
                            <div className="w-8.5 h-8.5">
                                <img
                                    className=" w-8.5 h-8.5 rounded-lg border-2 border-main-secondary"
                                    src={saleTag.media.icon.file}
                                />
                            </div>
                            <div>{saleTag.items_count}</div>
                            <div className="flex gap-2 items-center justify-center">
                                {/* Edit Btn  */}
                                <EditIconBtn
                                    handleOnClick={() => navigate(`edit/${saleTag.id}`)}
                                />
                                {/* Delete Btn  */}
                                <DeleteIconBtn handleOnClick={() => openDeleteModal(saleTag)} />
                                {/* setting Btn  */}
                                <SettingIconBtn
                                    handleOnClick={() => navigate(`${saleTag.id}/manage-products`)}
                                />
                            </div>
                        </TableRowLayout>
                    ))}
                </TableLayout>
                {!!saleTags.length && (
                    <Pagination
                        currentPage={currentPage}
                        paginationDetail={paginationDetail}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
            <DeleteConfirmModal
                title={
                    selectedSaleTag
                        ? selectedSaleTag.name
                        : selectedSaleTags.map((item) => item.name).join(", ")
                }
                modalIsOpen={deleteModal}
                onCloseDeleteModal={closeDeleteModal}
                onDelete={handleDelete}
                isLoading={isPending}
            />
        </section>
    )
}

export default SaleTags