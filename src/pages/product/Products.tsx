import PageTitle from "../../components/pages/PageTitle";
import BagTwoIcon from "../../components/icons/BagTwoIcon";
import AddSquareIcon from "../../components/icons/AddSquareIcon";
import DocumentTextIcon from "../../components/icons/DocumentTextIcon";
import ActionBtn from "../../components/formComponent/btn/ActionBtn";
import MainCard from "../../components/card/MainCard";
import DeleteBtn from "../../components/formComponent/btn/DeleteBtn";
import TableLayout from "../../components/layouts/table/TableLayout";
import TableRowLayout from "../../components/layouts/table/TableRowLayout";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { useState } from "react";
import {
  useDeleteProduct,
  useDuplicateProduct,
  useGetProducts,
  useMoveDraftProduct,
} from "../../services/query/products/ProductsQuery";
import type { ProductInterface } from "../../services/interface/ProductInterface";
import EditIconBtn from "../../components/formComponent/btn/EditIconBtn";
import DeleteIconBtn from "../../components/formComponent/btn/DeleteIconBtn";
import Pagination from "../../components/pages/Pagination";
import FilterCard from "../../components/pages/filter/FilterCard";
import CategoryFilter from "../../components/pages/filter/CategoryFilter";
import type { CategoryInterface } from "../../services/interface/CategoryInterface";
import BrandFilter from "../../components/pages/filter/brand/BrandFilter";
import type { BrandSummaryInterface } from "../../services/interface/BrandInterface";
import AttributeFilter from "../../components/pages/filter/attribute/AttributeFilter";
import type { AttributeSummaryInterface } from "../../services/interface/AttributeInterface";
import FeatureFilter from "../../components/pages/filter/feature/FeatureFilter";
import type { FeatureSummaryInterface } from "../../services/interface/FeatureInterface";
import DeleteConfirmModal from "../../components/modal/DeleteConfirmModal";
import ConfirmModal from "../../components/modal/ConfirmModal";
import DocumentForwardIcon from "../../components/icons/DocumentForwardIcon";
import DocumentCoppyIcon from "../../components/icons/DocumentCoppyIcon";
import SearchInputWithBtn from "../../components/formComponent/input/SearchInputWithBtn";

const Products = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const headerItems = [
    "Product code",
    "Product name",
    "Price",
    "stock",
    "category",
    "status",
    "",
  ];
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { mutateAsync, isPending } = useDeleteProduct();
  const { mutateAsync: moveDraftAsyncMutate, isPending: moveDraftIsPending } =
    useMoveDraftProduct();
  const { mutateAsync: duplicateAsyncMutate, isPending: duplicateIsPending } =
    useDuplicateProduct();
  const [search, setSearch] = useState<string>("");
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] =
    useState<ProductInterface | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<
    ProductInterface[] | []
  >([]);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [moveDraftModal, setMoveDraftModal] = useState<boolean>(false);
  const [duplicateModal, setDuplicateModal] = useState<boolean>(false);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([]);
  const [selectedBrandIds, setSelectedBrandIds] = useState<number[]>([]);
  const [selectedAttributeIds, setSelectedAttributeIds] = useState<number[]>(
    [],
  );
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<number[]>([]);
  const { data, isLoading } = useGetProducts({
    page: currentPage,
    search,
    category_ids: selectedCategoryIds,
    brand_ids: selectedBrandIds,
    attribute_ids: selectedAttributeIds,
    feature_ids: selectedFeatureIds,
  });
  const paginationDetail = data?.meta;
  const products = data?.data ?? [];

  const handleSerch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleIsSelected = (product: ProductInterface, isSelected: boolean) => {
    setSelectedProducts((prev) =>
      prev.filter((item) => item.id !== product.id),
    );
    if (isSelected) setSelectedProducts((prev) => [...prev, product]);
  };

  const handleSelectAll = (isSelected: boolean) => {
    setIsAllSelected(isSelected);
    if (isSelected) setSelectedProducts(products);
    if (!isSelected) setSelectedProducts([]);
  };

  const openDeleteModal = (product: ProductInterface) => {
    setSelectedProduct(() => product);
    setDeleteModal(true);
  };
  const openDuplicateModal = (product: ProductInterface) => {
    setSelectedProduct(() => product);
    setDuplicateModal(true);
  };

  const closeDeleteModal = () => {
    setSelectedProduct(null);
    setDeleteModal(false);
  };
  const closeMoveDraftModal = () => {
    setMoveDraftModal(false);
  };

  const handleDelete = async () => {
    if (selectedProducts.length) {
      // TODO: implements multiple delete
    }
    if (selectedProduct) {
      try {
        await mutateAsync(selectedProduct.id);

        await queryClient.invalidateQueries({
          queryKey: ["products"],
        });

        setDeleteModal(false);
        setSelectedProduct(null);
      } catch (error) {}
    }
  };
  const handleDuplicate = async () => {
    if (selectedProduct) {
      try {
        await duplicateAsyncMutate(selectedProduct.id);

        await queryClient.invalidateQueries({
          queryKey: ["products"],
        });

        setDuplicateModal(false);
        setSelectedProduct(null);
      } catch (error) {}
    }
  };

  const handleMoveDraft = async () => {
    if (!selectedProducts.length) return;
    try {
      await Promise.all(
        selectedProducts.map((product) => moveDraftAsyncMutate(product.id)),
      );

      setSelectedProducts([]);

      await queryClient.invalidateQueries({
        queryKey: ["products"],
      });

      setMoveDraftModal(false);
    } catch (error) {}
  };

  const toggleSelectCategory = (selectedCatedory: CategoryInterface) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(selectedCatedory.id)
        ? prev.filter((i) => i !== selectedCatedory.id)
        : [...prev, selectedCatedory.id],
    );
  };

  const toggleSelectBrand = (selectedBrand: BrandSummaryInterface) => {
    setSelectedBrandIds((prev) =>
      prev.includes(selectedBrand.id)
        ? prev.filter((i) => i !== selectedBrand.id)
        : [...prev, selectedBrand.id],
    );
  };

  const toggleSelectAttribute = (
    selectedAttribute: AttributeSummaryInterface,
  ) => {
    setSelectedAttributeIds((prev) =>
      prev.includes(selectedAttribute.id)
        ? prev.filter((i) => i !== selectedAttribute.id)
        : [...prev, selectedAttribute.id],
    );
  };

  const toggleSelectFeature = (selectedFeature: FeatureSummaryInterface) => {
    setSelectedFeatureIds((prev) =>
      prev.includes(selectedFeature.id)
        ? prev.filter((i) => i !== selectedFeature.id)
        : [...prev, selectedFeature.id],
    );
  };

  return (
    <section className="grid gap-5">
      <PageTitle
        icon={<BagTwoIcon />}
        title="All Products"
        to="/products/create"
        btnIcon={<AddSquareIcon />}
        btnTitle="Add New Product"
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
          {/* Move to draft button  */}
          <ActionBtn
            isDark={false}
            icon={<DocumentTextIcon />}
            title="Move to draft"
            disabled={!selectedProducts.length}
            onclick={() => setMoveDraftModal(true)}
          />
          <DeleteBtn
            isDisabled={!selectedProducts.length}
            handleClick={() => setDeleteModal(true)}
          />
          <div className="flex gap-2">
            <SearchInputWithBtn
              customClass="w-[640px]"
              placeholderTitle="search in products"
              setSearchValue={(value) => handleSerch(value)}
            />
          </div>
        </div>
      </MainCard>
      <div className="grid gap-4 grid-cols-8">
        <div className="col-span-6 grid gap-4">
          <TableLayout
            headerItems={headerItems}
            isLoading={isLoading}
            noDataExist={!products.length}
            notExistBodyTitle="No products found."
          >
            {products.map((product) => (
              <TableRowLayout
                key={product.id}
                gridColsCount={7}
                isSelectedDefaultValue={selectedProducts.some(
                  (p) => p.id == product.id,
                )}
                handleIsSelected={(isSelected) =>
                  handleIsSelected(product, isSelected)
                }
              >
                <div>
                  <span className="font-medium text-sm leading-5.25">
                    #{product.id}
                  </span>
                </div>
                <div className="h-11 overflow-hidden">
                  <span
                    className="font-medium text-sm leading-5.25 line-clamp-2"
                    title={product.name_en}
                  >
                    {product.name_en}
                  </span>
                </div>
                <div className="grid gap-1">
                  <span className="font-medium text-sm leading-5.25">
                    ${product.price_prettified}
                  </span>
                  {product.has_discount && (
                    <span className="font-medium text-sm leading-5.25 text-red">
                      (${product.discounted_prettified})
                    </span>
                  )}
                </div>
                <div>
                  <span
                    className={`font-medium text-sm leading-5.25 ${product.in_stock ? "text-primary-primary" : "text-red"}`}
                  >
                    {product.in_stock ? "Available" : "Out of stock"}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-sm leading-5.25">
                    {product.categories
                      .map((category) => category.name)
                      .join("\\")}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-sm leading-5.25">
                    {String(product.status).toLowerCase()}
                  </span>
                </div>
                <div className="flex gap-2 items-center justify-center">
                  {/* Edit Btn  */}
                  <EditIconBtn
                    handleOnClick={() => navigate(`edit/${product.id}`)}
                  />
                  {/* Delete Btn  */}
                  <DeleteIconBtn
                    handleOnClick={() => openDeleteModal(product)}
                  />
                  {/* TODO: add url */}
                  <button
                    onClick={() => ""}
                    title="Product page"
                    className="text-primary-dark tarnsition-all hover:text-primary-light"
                  >
                    <DocumentForwardIcon />
                  </button>
                  <button
                    onClick={() => openDuplicateModal(product)}
                    title="Copy to draft"
                    className="text-primary-dark tarnsition-all hover:text-primary-light"
                  >
                    <DocumentCoppyIcon />
                  </button>
                </div>
              </TableRowLayout>
            ))}
          </TableLayout>
          {!!products.length && (
            <Pagination
              currentPage={currentPage}
              paginationDetail={paginationDetail}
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
          <BrandFilter
            selectedIds={selectedBrandIds}
            onToggle={(selectedBrand) => toggleSelectBrand(selectedBrand)}
          />
          <AttributeFilter
            selectedIds={selectedAttributeIds}
            onToggle={(selectedAttribute) =>
              toggleSelectAttribute(selectedAttribute)
            }
          />
          <FeatureFilter
            selectedIds={selectedFeatureIds}
            onToggle={(selectedFeature) => toggleSelectFeature(selectedFeature)}
          />
        </FilterCard>
      </div>
      <DeleteConfirmModal
        title={
          selectedProduct
            ? selectedProduct.name_en
            : selectedProducts.map((item) => item.name_en).join(", ")
        }
        modalIsOpen={deleteModal}
        onCloseDeleteModal={closeDeleteModal}
        onDelete={handleDelete}
        isLoading={isPending}
      />
      <ConfirmModal
        title={` Are you sure you want to move ${
          selectedProduct
            ? selectedProduct.name_en
            : selectedProducts.map((item) => item.name_en).join(", ")
        } to draft`}
        modalIsOpen={moveDraftModal}
        onCloseModal={closeMoveDraftModal}
        onAction={handleMoveDraft}
        isLoading={moveDraftIsPending}
        actionBtnIcon={<DocumentTextIcon />}
        actionBtnTitle="Move to draft"
        actionBtnBg="text-white bg-primary-light hover:bg-primary-primary"
      />
      <ConfirmModal
        title={` Are you sure you want to make copy of ${selectedProduct?.name_en} `}
        modalIsOpen={duplicateModal}
        onCloseModal={() => setDuplicateModal(false)}
        onAction={handleDuplicate}
        isLoading={duplicateIsPending}
        actionBtnIcon={<DocumentCoppyIcon />}
        actionBtnTitle="Copy to draft"
        actionBtnBg="text-white bg-primary-light hover:bg-primary-primary"
      />
    </section>
  );
};

export default Products;
