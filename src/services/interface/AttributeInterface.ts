import type { UniqueIdentifier } from "@dnd-kit/core";
import type { FileInterface, PaginationResponseInterface } from "./Interfaces";
import type { CategorySummaryInterface } from "./CategoryInterface";

export interface ResponseAtributesDataInterface {
  meta: PaginationResponseInterface;
  data: AttributeInterface[];
}

export type AttributeType =
  | "TEXT"
  | "BOOLEAN"
  | "SINGLE_OPTION"
  | "MULTIPLE_OPTION";
export interface AttributeInterface {
  id: number;
  name: string;
  type: AttributeType;
  is_filter: boolean;
  categories: CategorySummaryInterface[];
  options: AttributeOptionsInterface[] | [];
  products_count: number;
  media: { icon: FileInterface };
}

export interface AttributeOptionsInterface {
  id: number;
  attribute_id: number;
  name_fa: string;
  name_en: string;
  priority: number;
}

export interface CreateAttributeInterface {
  name: string;
  type: AttributeType;
  is_filter: boolean;
  icon_id: number;
  category_ids: number[];
  options: CreateAttributeOptionsForAPIInterface[] | [];
}

export interface CreateAttributeOptionsForAPIInterface {
  name_fa: string;
  name_en: string;
  priority: number;
}
export interface CreateAttributeOptionsInterface {
  id: UniqueIdentifier;
  name_fa: string;
  name_en: string;
  priority: number;
}

export interface GetAttributedPropsInterface {
  page: number;
  search?: string;
  per_page?: number;
  category_ids?: number[];
}
