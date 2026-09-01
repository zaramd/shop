import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react'
import { useNavigate } from 'react-router';
import { useDeleteColor } from '../../../services/query/colors/ColorsQuery';
import type { BrandInterface } from '../../../services/interface/BrandInterface';
import { useGetBrands } from '../../../services/query/brands/BrandQuery';
import PageTitle from '../../../components/pages/PageTitle';
import BrandIcon from '../../../components/icons/BrandIcon';
import AddSquareIcon from '../../../components/icons/AddSquareIcon';
import MainCard from '../../../components/card/MainCard';
import DeleteBtn from '../../../components/formComponent/btn/DeleteBtn';
import SearchInputWithBtn from '../../../components/formComponent/SearchInputWithBtn';
import TableLayout from '../../../components/layouts/table/TableLayout';
import TableRowLayout from '../../../components/layouts/table/TableRowLayout';
import EditIconBtn from '../../../components/formComponent/btn/EditIconBtn';
import DeleteIconBtn from '../../../components/formComponent/btn/DeleteIconBtn';
import Pagination from '../../../components/pages/Pagination';
import DeleteConfirmModal from '../../../components/modal/DeleteConfirmModal';

const Brands = () => {
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const headerItems = ["Brand's Name", "Logo", "product counts", ""];
    const [currentPage, setCurrentPage] = useState<number>(1);
    const { mutate, isPending } = useDeleteColor();
    const [search, setSearch] = useState<string>("");
    const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
    const [selectedBrand, setSelectedBrand] = useState<BrandInterface | null>(
        null,
    );
    const [selectedBrands, setSelectedBrands] = useState<BrandInterface[]>([]);
    const [deleteModal, setDeleteModal] = useState<boolean>(false);
    const { data, isLoading } = useGetBrands({ page: currentPage, search });
    const paginationDetail = data?.meta;
    const brands = data?.data ?? [];

    const handleSerch = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };
    const handleIsSelected = (brand: BrandInterface, isSelected: boolean) => {
        setSelectedBrands((prev) => prev.filter((item) => item.id !== brand.id));
        if (isSelected) setSelectedBrands((prev) => [...prev, brand]);
    };
    const handleSelectAll = (isSelected: boolean) => {
        setIsAllSelected(isSelected);
        if (isSelected) setSelectedBrands(brands);
        if (!isSelected) setSelectedBrands([]);
    };
    const openDeleteModal = (brand: BrandInterface) => {
        setSelectedBrand((prev) => brand);
        setDeleteModal(true);
    };
    const closeDeleteModal = () => {
        setSelectedBrand(null);
        setDeleteModal(false);
    };
    const handleDelete = () => {
        if (setSelectedBrands.length) {
            // TODO: implements multiple delete
        }
        if (selectedBrand) {
            mutate(selectedBrand.id, {
                onSuccess() {
                    queryClient.invalidateQueries({
                        queryKey: ["brands"],
                    });
                    setDeleteModal(false);
                    setSelectedBrand(null);
                },
            });
        }
    };

    return (
        <section className="grid gap-2.5">
            <PageTitle
                icon={<BrandIcon />}
                title="All Brands"
                to="/products/brands/create"
                btnIcon={<AddSquareIcon />}
                btnTitle="Add new Brand"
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
                        isDisabled={!selectedBrands.length}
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
                    noDataExist={!brands.length}
                    notExistBodyTitle="No Brands found."
                >
                    {brands.map((brand, index) => (
                        <TableRowLayout
                            key={index}
                            gridColsCount={4}
                            isSelectedDefaultValue={isAllSelected}
                            handleIsSelected={(isSelected) =>
                                handleIsSelected(brand, isSelected)
                            }
                        >
                            <div>{brand.name_en}</div>
                            <div className="w-8.5 h-8.5">
                                <img src={brand.media.logo?.file} alt={brand.name_en} />
                            </div>
                            <div>{brand.products_count}</div>
                            <div className="flex gap-2 items-center justify-center">
                                {/* Edit Btn  */}
                                <EditIconBtn
                                    handleOnClick={() => navigate(`edit/${brand.id}`)}
                                />
                                {/* Delete Btn  */}
                                <DeleteIconBtn handleOnClick={() => openDeleteModal(brand)} />
                            </div>
                        </TableRowLayout>
                    ))}
                </TableLayout>
                {!!brands.length && (
                    <Pagination
                        currentPage={currentPage}
                        paginationDetail={paginationDetail}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
            <DeleteConfirmModal
                title={
                    selectedBrand
                        ? selectedBrand.name_en
                        : selectedBrands.map((item) => item.name_en).join(", ")
                }
                modalIsOpen={deleteModal}
                onCloseDeleteModal={closeDeleteModal}
                onDelete={handleDelete}
                isLoading={isPending}
            />
        </section>
    )
}

export default Brands