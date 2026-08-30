import PageTitle from "../../components/pages/PageTitle";
import BagTwoIcon from "../../components/icons/BagTwoIcon";
import AddSquareIcon from "../../components/icons/AddSquareIcon";
import DocumentTextIcon from "../../components/icons/DocumentTextIcon";
import ActionBtn from "../../components/formComponent/btn/ActionBtn";
import MainCard from "../../components/card/MainCard";
import DeleteBtn from "../../components/formComponent/btn/DeleteBtn";
import SearchInputWithBtn from "../../components/formComponent/SearchInputWithBtn";
import TableLayout from "../../components/layouts/table/TableLayout";
import TableRowLayout from "../../components/layouts/table/TableRowLayout";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { useState } from "react";
import {
  useDeleteProduct,
  useGetProducts,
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
  const { mutate, isPending } = useDeleteProduct();
  const [search, setSearch] = useState<string>("");
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] =
    useState<ProductInterface | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<ProductInterface[]>(
    [],
  );
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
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

  const closeDeleteModal = () => {
    setSelectedProduct(null);
    setDeleteModal(false);
  };

  const handleDelete = () => {
    if (selectedProducts.length) {
      // TODO: implements multiple delete
    }
    if (selectedProduct) {
      mutate(selectedProduct.id, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: ["products"],
          });
          setDeleteModal(false);
          setSelectedProduct(null);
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
        title="All products"
        to="/products/create"
        btnIcon={<AddSquareIcon />}
        btnTitle="Add new product"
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
                isSelectedDefaultValue={isAllSelected}
                handleIsSelected={(isSelected) =>
                  handleIsSelected(product, isSelected)
                }
              >
                <div>
                  <span className="font-medium text-sm leading-5.25">
                    #{product.id}
                  </span>
                </div>
                <div>
                  <span className="font-medium text-sm leading-5.25">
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
                    {product.status_info.name}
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
    </section>
  );
};

export default Products;
