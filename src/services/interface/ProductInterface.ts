import type { UniqueIdentifier } from "@dnd-kit/core";
import type { AttributeSummaryInterface } from "./AttributeInterface";
import type { BrandInterface } from "./BrandInterface";
import type { CategoryInterface } from "./CategoryInterface";
import type { ColorSummaryInterface } from "./ColorInterface";
import type {
  BackBooleanType,
  BaseResponseDataInterface,
  FileInterface,
  GetBasePropsInterface,
} from "./Interfaces";
import type { DiscountType } from "./SaleTagInterface";

export interface GetProductsPropsInterface extends GetBasePropsInterface {
  category_ids?: number[];
  brand_ids?: number[];
  attribute_ids?: number[];
  feature_ids?: number[];
}
interface ProductStatusInfo {
  name: string;
  color: string;
}
export type ProductStatuses = "DRAFT" | "DISABLED" | "PUBLISHING" | "PUBLISHED";
export type ProductShippingType = "MOTOR_DELIVERY" | "TRUCK_DELIVERY";
export type ProductRelatedType = "MANUAL" | "AUTO" | "SEMI_AUTO";
export type ProductDiscountType = "PERCENT" | "AMOUNT";
export interface ProductInterface {
  id: number;
  name_fa: string;
  name_en: string;
  slug: string;
  summary: string;
  review: string;
  comment_api: string;
  point_amount: number;
  visit_count: number;
  comment_count: number;
  weight: number;
  rate_avg: number;
  meta_title: string;
  meta_keywords: string[];
  meta_description: string;
  canonical: string;
  status: ProductStatuses;
  status_info: ProductStatusInfo;
  shipping_type: ProductShippingType;
  relatable: boolean;
  has_related_product: boolean;
  commentable: boolean;
  whishlistable: boolean;
  in_stock_notificationable: boolean;
  priority: number;
  has_stock: boolean;
  in_stock: boolean;
  price: number;
  price_prettified: string;
  discount_type: ProductDiscountType;
  discount_amount: number;
  has_discount: boolean;
  discounted: number;
  discounted_prettified: string;
  brand: BrandInterface;
  categories: CategoryInterface[];
  category_ids: number[];
  items: ProductItemInterface[];
}

export interface ProductSummaryInterface {
  id: number;
  name_en: string;
}
export interface ResponseProductsDataInterface extends BaseResponseDataInterface {
  data: ProductInterface[];
}

export interface ProductItemInterface {
  id: number;
  product: ProductInterface;
}

export type CreateProductSteps = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

interface CreateProductBasicsInterface {
  isCompleted: boolean;
}
export interface CreateProductStepCategoryInterface extends CreateProductBasicsInterface {
  category_ids: number[];
}
export interface CreateProductStepBasicInformationInterface extends CreateProductBasicsInterface {
  name_fa: string;
  name_en: string;
  slug: string;
  brand_id: number;
  summary: string;
}
export interface CreateProductStepAttributesInterface extends CreateProductBasicsInterface {
  attributes: AddedAttributesInterface[];
}

export interface AttributeInterface {
  id: number;
  priority: number;
  is_default: boolean;
  is_main: boolean;
  value: string;
  summary_fa: string;
  summary_en: string;
  content: string;
  option_ids: number[] | [];
}
export interface TextAttributeInterface {
  value: string;
  summary_fa: string;
  summary_en: string;
  content: string;
  is_default: boolean;
}
export interface BooleanAttributeInterface {
  value: string;
}
export interface SingleOptionAttributeInterface {
  content: string;
  is_default: boolean;
  option_ids: number[] | [];
}
export interface MultipleOptionsAttributeInterface {
  option_ids: number[] | [];
}
export interface AddedAttributesInterface extends AttributeSummaryInterface {
  values: AttributeInterface;
}

export interface CreateProductStepGeneralAttributesInterface extends CreateProductBasicsInterface {
  feature_ids: number[];
}
export interface CreateProductStepColorInterface extends CreateProductBasicsInterface {
  items: ColorItemInterface[];
  gallery_ids: FileInterface[];
}
export interface ColorItemInterface {
  color: ColorSummaryInterface;
  color_id: number;
  is_main: boolean;
  main_id: number;
  main: FileInterface;
  guarantee_id: number;
  base_price: number;
  price: number;
  discount_type: DiscountType;
  discount_amount: number;
  stock: number;
  max_qty: number;
}
export interface CreateProductStepStockInterface extends CreateProductBasicsInterface {
  items: ColorItemInterface[];
}
export interface CreateProductStepDescriptionInterface extends CreateProductBasicsInterface {
  review: string;
}
export type SidebarType = "VIDEO" | "BLOG";
export type SidebarStatus = "ACTIVE" | "INACTIVE";
export type SidebarSource = "INSOURCE" | "OUTSOURCE";
export interface CreateProductStepSidebarInterface extends CreateProductBasicsInterface {
  sidebars: (InsourceSidebarInterface | OutsourceSidebarInterface)[];
}
export interface InsourceSidebarInterface {
  id: UniqueIdentifier;
  title: string;
  item_id: number;
  file: FileInterface;
  link: string;
  type: SidebarType;
  status: SidebarStatus;
  priority: number;
  source: SidebarSource;
}
export interface OutsourceSidebarInterface {
  id: UniqueIdentifier;
  title: string;
  summary: string;
  link: string;
  poster_id: number;
  type: SidebarType;
  status: SidebarStatus;
  priority: number;
  source: SidebarSource;
  poster: FileInterface;
}
export interface CreateProductStepSettingInterface extends CreateProductBasicsInterface {
  product_related_type: ProductRelatedType;
  relative_ids: number[];
  relatable: boolean;
  blog_related_type: ProductRelatedType;
  blog_ids: number[];
  blog_relatable: boolean;
  commentable: boolean;
  wishlistable: boolean;
  in_stock_notificationable: boolean;
  weight: string | number;
  shipping_type: ProductShippingType;
  comment_api: string;
  point_amount: string | number;
  meta_title: string;
  meta_keywords: string[];
  meta_description: string;
  canonical: string;
  status: ProductStatuses;
  publish_at: string | null;
}

export interface ProductValueForBackInterface {
  category_ids: number[];
  name_fa: string;
  name_en: string;
  slug: string;
  brand_id: number;
  summary: string;
  attributes:
    | {
        id: number;
        priority: number;
        is_default: BackBooleanType;
        is_main: BackBooleanType;
        value: string;
        summary_fa: string;
        summary_en: string;
        content: string;
        option_ids: number[] | [];
      }[]
    | [];
  feature_ids: number[] | [];
  items: {
    color_id: number;
    is_main: BackBooleanType;
    main_id: number;
    main: FileInterface;
    guarantee_id: number;
    base_price: number;
    price: number;
    discount_type: DiscountType;
    discount_amount: number;
    stock: number;
    max_qty: number;
  }[];
  gallery_ids: number[] | [];
  review: string;
  sidebars: {
    insource: {
      id: number;
      type: SidebarType;
      status: SidebarStatus;
      priority: number;
    }[];
    outsource: {
      title: string;
      summary: string;
      link: string;
      poster_id: number;
      type: SidebarType;
      status: SidebarStatus;
      priority: number;
    }[];
  };
  product_related_type: ProductRelatedType;
  relative_ids: number[];
  relatable: BackBooleanType;
  blog_related_type: ProductRelatedType;
  blog_ids: number[];
  blog_relatable: BackBooleanType;
  commentable: BackBooleanType;
  wishlistable: BackBooleanType;
  in_stock_notificationable: BackBooleanType;
  weight: string | number;
  shipping_type: ProductShippingType;
  comment_api: string;
  point_amount: string | number;
  meta_title: string;
  meta_keywords: string[];
  meta_description: string;
  canonical: string;
  status: ProductStatuses;
  publish_at: string;
}
