import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useDeleteFeature, useGetFeatures } from '../../../services/query/features/FeaturesQuery';
import type { FeatureInterface } from '../../../services/interface/FeatureInterface';
import PageTitle from '../../../components/pages/PageTitle';
import GhostIcon from '../../../components/icons/GhostIcon';
import AddSquareIcon from '../../../components/icons/AddSquareIcon';
import MainCard from '../../../components/card/MainCard';
import DeleteBtn from '../../../components/formComponent/btn/DeleteBtn';
import TableLayout from '../../../components/layouts/table/TableLayout';
import TableRowLayout from '../../../components/layouts/table/TableRowLayout';
import EditIconBtn from '../../../components/formComponent/btn/EditIconBtn';
import DeleteIconBtn from '../../../components/formComponent/btn/DeleteIconBtn';
import Pagination from '../../../components/pages/Pagination';
import DeleteConfirmModal from '../../../components/modal/DeleteConfirmModal';
import SearchInputWithBtn from '../../../components/formComponent/input/SearchInputWithBtn';

const Features = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const headerItems = ["icon", "name", "product counts", ""];
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { mutate, isPending } = useDeleteFeature();
  const [search, setSearch] = useState<string>("");
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [selectedFeature, setSelectedFeature] = useState<FeatureInterface | null>(
    null,
  );
  const [selectedFeatures, setSelectedFeatures] = useState<FeatureInterface[]>([]);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const { data, isLoading } = useGetFeatures({ page: currentPage, search });
  const paginationDetail = data?.meta;
  const features = data?.data ?? [];
  const handleSerch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleIsSelected = (feature: FeatureInterface, isSelected: boolean) => {
    setSelectedFeatures((prev) => prev.filter((item) => item.id !== feature.id));
    if (isSelected) setSelectedFeatures((prev) => [...prev, feature]);
  };
  const handleSelectAll = (isSelected: boolean) => {
    setIsAllSelected(isSelected);
    if (isSelected) setSelectedFeatures(features);
    if (!isSelected) setSelectedFeatures([]);
  };
  const openDeleteModal = (feature: FeatureInterface) => {
    setSelectedFeature((prev) => feature);
    setDeleteModal(true);
  };
  const closeDeleteModal = () => {
    setSelectedFeature(null);
    setDeleteModal(false);
  };
  const handleDelete = () => {
    if (selectedFeatures.length) {
      // TODO: implements multiple delete
    }
    if (selectedFeature) {
      mutate(selectedFeature.id, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: ["features"],
          });
          setDeleteModal(false);
          setSelectedFeature(null);
        },
      });
    }
  };
  return (
    <section className="grid gap-2.5">
      <PageTitle
        icon={<GhostIcon />}
        title="All General Attribute"
        to="/products/features/create"
        btnIcon={<AddSquareIcon />}
        btnTitle="Add new General Attribute"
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
            isDisabled={!selectedFeatures.length}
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
          noDataExist={!features.length}
          notExistBodyTitle="No Attribute Found."
        >
          {features.map((feature, index) => (
            <TableRowLayout
              key={index}
              gridColsCount={4}
              isSelectedDefaultValue={isAllSelected}
              handleIsSelected={(isSelected) =>
                handleIsSelected(feature, isSelected)
              }
            >
              <div className="w-8.5 h-8.5">
                <img
                  className=" w-8.5 h-8.5 rounded-lg border-2 border-main-secondary"
                  src={feature.media.icon.file}
                />
              </div>
              <div>{feature.name}</div>
              <div>{feature.products_count}</div>
              <div className="flex gap-2 items-center justify-center">
                {/* Edit Btn  */}
                <EditIconBtn
                  handleOnClick={() => navigate(`edit/${feature.id}`)}
                />
                {/* Delete Btn  */}
                <DeleteIconBtn handleOnClick={() => openDeleteModal(feature)} />
              </div>
            </TableRowLayout>
          ))}
        </TableLayout>
        {!!features.length && (
          <Pagination
            currentPage={currentPage}
            paginationDetail={paginationDetail}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
      <DeleteConfirmModal
        title={
          selectedFeature
            ? selectedFeature.name
            : selectedFeatures.map((item) => item.name).join(", ")
        }
        modalIsOpen={deleteModal}
        onCloseDeleteModal={closeDeleteModal}
        onDelete={handleDelete}
        isLoading={isPending}
      />
    </section>
  )
}

export default Features