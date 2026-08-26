import type { FileInterface } from "./Interfaces";

export type CategoryLevel = 1 | 2 | 3;
export type CategoryStatus = "ACTIVE" | "INACTIVE";

export interface CategoryInterface {
  id: number;
  name: string;
  level: CategoryLevel;
  children: CategoryInterface[];
}
interface CategoryStatusInfo {
  name: string;
  color: string;
}
interface CategoryMediaInterface {
  main: FileInterface;
  icon: FileInterface;
}
interface CategoryParentInterface {
  id: number;
  name: string;
}
export interface CategoryAllDataInterface {
  id: number;
  parent_id: number;
  name: string;
  slug: string;
  level: number;
  meta_title: string;
  meta_keywords: string[];
  meta_description: string;
  canonical: string;
  status: CategoryStatus;
  status_info: CategoryStatusInfo;
  priority: number;
  products_count: number;
  deleted_at: string;
  jdeleted_at: string;
  deleted_at_for_humans: string;
  created_at: string;
  jcreated_at: string;
  created_at_for_humans: string;
  updated_at: string;
  jupdated_at: string;
  updated_at_for_humans: string;
  parent: CategoryParentInterface;
  media: CategoryMediaInterface;
}

export interface CategorySummaryInterface {
  id: number;
  name: string;
}

export interface GetCategoriesPropsInterface {
  level: CategoryLevel;
  search?: string;
}

export type ResponseCategoriesDataInterface = Record<
  string,
  CategoryAllDataInterface[]
>;

export interface CreateCategoryInterface {
  parent_id: number | "";
  name: string;
  slug: string;
  meta_title: string;
  meta_keywords: string[] | [];
  meta_description: string;
  canonical: string;
  status: CategoryStatus;
  icon_id: number | "";
  main_id: number | "";
}
