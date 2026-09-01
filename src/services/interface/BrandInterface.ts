import type { CategoryInterface } from "./CategoryInterface";
import type { BaseResponseDataInterface, FileInterface, GetBasePropsInterface } from "./Interfaces";

export interface BrandInterface {
  id: number;
  name_fa: string;
  name_en: string;
  products_count: number;
  slug: string;
  description: string;
  meta_title: string;
  meta_keywords: string[];
  meta_description: string
  meta_canonical: string
  categories: CategoryInterface[],
  media: {
    logo: FileInterface
  }
}
export interface BrandSummaryInterface {
  id: number;
  name_en: string;
}
export interface GetBrandsPropsInterface extends GetBasePropsInterface { }
export interface ResponseBrandDataInterface extends BaseResponseDataInterface {
  data: BrandInterface[];
}
export interface CreateBrandInterface {
  name_fa: string;
  name_en: string;
  slug: string;
  description: string;
  meta_title: string;
  meta_keywords: string[];
  meta_description: string
  canonical: string
  category_ids: number[],
  logo_id: number
}