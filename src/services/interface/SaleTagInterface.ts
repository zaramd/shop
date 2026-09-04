import type { BaseResponseDataInterface, FileInterface, GetBasePropsInterface } from "./Interfaces";
import type { ProductItemInterface } from "./ProductInterface";


export type SaleTagManageProductsStatus = "ACTIVE" | "INACTIVE";
export type DiscountType = "AMOUNT" | "PERCENT"
export interface GetSaleTagsPropsInterface extends GetBasePropsInterface { }
export interface ResponseSaleTagDataInterface extends BaseResponseDataInterface {
    data: SaleTagInterface[];
}
export interface SaleTagInterface {
    id: number;
    name: string;
    items_count: number;
    slug: string;
    meta_title: string;
    meta_keywords: string[] | [];
    meta_description: string;
    canonical: string;
    media: {
        icon: FileInterface
    };
    status: SaleTagManageProductsStatus;
    special_start_at: string;
    special_expire_at: string;
    items: saleTagManageProductsItemsInterface[]
}
export interface saleTagManageProductsItemsInterface {
    id: number;
    discount_amount: number;
    discount_in_amount: number;
    discount_in_amount_prettified: number;
    discount_in_percent: number;
    discount_type: DiscountType;
    discounted: number;
    has_discount: boolean;
    max_qty: number;
    price: number;
    stock: number;
    product_item: ProductItemInterface
}
export interface CreateSaleTagInterface {
    name: string;
    icon_id: number;
    slug: string;
    meta_title: string;
    meta_keywords: string[] | [];
    meta_description: string;
    canonical: string;
}
export interface CreateSaleTagManageProductsInterface {
    status: SaleTagManageProductsStatus;
    special_start_at: string;
    special_expire_at: string;
    items: CreateSaleTagManageProductsItemsInterface[]
}
export interface CreateSaleTagManageProductsItemsInterface {
    id: number;
    price: number;
    discount_type: DiscountType;
    discount_amount: number;
    stock: number;
}