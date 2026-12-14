import { useEffect, useState } from "react";
import { useProductData } from "../../../../services/query/data/DataQuery";
import MainCard from "../../../card/MainCard";
import SearchInput from "../../../formComponent/input/SearchInput";
import ToggleSwitchInput from "../../../formComponent/input/ToggleSwitchInput";
import SpinIcon from "../../../icons/SpinIcon";
import ModalLayout from "../../../modal/ModalLayout";
import CloseIcon from "../../../icons/CloseIcon";
import ActionBtn from "../../../formComponent/btn/ActionBtn";
import GrayActionBtn from "../../../formComponent/btn/GrayActionBtn";
import { useField } from "formik";
import type {
  ProductRelatedType,
  ProductSummaryInterface,
} from "../../../../services/interface/ProductInterface";

interface PropsInterface {
  showModal: boolean;
  onClose: () => void;
}

const RelatedProductModal = ({ showModal, onClose }: PropsInterface) => {
  const { data, isLoading } = useProductData();
  const products = data ?? [];
  const [filteredProducts, setFilteredProducts] = useState<
    ProductSummaryInterface[] | []
  >([]);
  const [selectedProducts, setSelectedProducts] = useState<
    ProductSummaryInterface[] | []
  >([]);
  const [productRelatedTypeField, , helpers] = useField<ProductRelatedType>(
    "product_related_type",
  );
  const isProductRelatedTypeChecked =
    productRelatedTypeField.value == "SEMI_AUTO";
  const [relativeIdsField, , relativeIdsHelpers] = useField("relative_ids");
  const productDefaultValue = relativeIdsField.value;
  useEffect(() => {
    if (products && productDefaultValue.length > 0) {
      setSelectedProducts(
        products.filter((p) => productDefaultValue.includes(p.id)),
      );
    }
  }, [products]);
  const handleProductRelatedType = (data: boolean) => {
    helpers.setValue(data ? "SEMI_AUTO" : "MANUAL");
  };
  const handleSearch = (data: string) => {
    if (!data) setFilteredProducts([]);
    else
      setFilteredProducts(
        products.filter((product) =>
          product.name_en.toLowerCase().includes(data.toLowerCase()),
        ),
      );
  };
  const handleSelectProduct = (product: ProductSummaryInterface) => {
    const updated = selectedProducts.filter(
      (selectedProduct) => selectedProduct.id !== product.id,
    );
    setSelectedProducts([...updated, product]);
  };

  const removeSelectedProduct = (product: ProductSummaryInterface) => {
    setSelectedProducts((prev) => prev.filter((p) => p.id !== product.id));
  };
  const addProduct = () => {
    relativeIdsHelpers.setValue(selectedProducts.map((p) => p.id));
    onClose();
  };

  return (
    <ModalLayout
      isOpen={showModal}
      onClose={onClose}
      title="Manual and automatic settings for related products"
      bg="bg-white"
    >
      <div className="w-200 grid gap-5">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <ToggleSwitchInput name="relatable" />
          <span className="font-medium text-md leading-6 text-text-black">
            Display related products for this product
          </span>
        </label>
        {/* related Products title  */}
        <div className="w-fit p-4.25 bg-surface-inside rounded-lg">
          <span className="font-medium text-md leading-5.25 text-primary-dark">
            Select related products*
          </span>
        </div>
        {/* select related Products part  */}
        <MainCard>
          <div className="w-full grid gap-2.5">
            {selectedProducts.length > 0 &&
              selectedProducts.map((product) => {
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-start gap-2.5 bg-gray-80 py-1.25 px-2.5 rounded-sm"
                  >
                    <button onClick={() => removeSelectedProduct(product)}>
                      <CloseIcon />
                    </button>
                    <span className="font-medium text-sm leading-[140%] text-text-black">
                      {product.name_en}
                    </span>
                  </div>
                );
              })}
            {isLoading ? (
              <div className="text-gray-80">
                <SpinIcon />
              </div>
            ) : (
              <SearchInput
                placeholderTitle="search blogs"
                customClass="w-full"
                setSearchValue={(data) => handleSearch(data)}
              />
            )}
            <div className="h-80 flex flex-col content-start gap-2.5 overflow-y-scroll hide-scrollbar">
              {filteredProducts.map((product) => {
                return (
                  <button
                    type="button"
                    key={product.id}
                    className="w-full py-2.5 px-3.75 rounded-lg transition-all hover:bg-gray-80 disabled:cursor-not-allowed!  bg-gray-95 text-text-black"
                    onClick={() => handleSelectProduct(product)}
                  >
                    <span className="font-normal text-sm leading-5.25">
                      {product.name_en}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </MainCard>
        <div className="grid gap-2.5">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <label className="flex items-center gap-2 cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={isProductRelatedTypeChecked}
                  onChange={(e) => handleProductRelatedType(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9.5 h-3.75 bg-gray-300 rounded-[18px] shadow-[inset_0px_0px_5px_0px_#00000080] peer-checked:bg-primary-dark transition-colors" />
                <div className="absolute top-0 left-0 w-3.75 h-3.75 bg-[#E4E4FF] rounded-full shadow-[1px_0px_2px_0px_#00000057] transition-transform peer-checked:translate-x-7" />
              </div>
            </label>
            <span className="font-medium text-md leading-6 text-text-black">
              Display related products for this product
            </span>
          </label>
          <span className="text-left font-normal text-sm leading-5.25 text-primary-primary">
            If this option is disabled, only products that have been manually
            entered will be displayed.
          </span>
        </div>
        <div className="flex items-center justify-end gap-5">
          <ActionBtn title="Add" onclick={() => addProduct()} />
          <GrayActionBtn title="cancel" onclick={onClose} />
        </div>
      </div>
    </ModalLayout>
  );
};

export default RelatedProductModal;
