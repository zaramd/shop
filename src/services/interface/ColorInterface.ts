import type { FileInterface, PaginationResponseInterface } from "./Interfaces";

export interface GetColorsPropsInterface {
  page: number;
  search?: string;
  per_page?: number;
}

export interface ResponseColorDataInterface {
  meta: PaginationResponseInterface;
  data: ColorInterface[];
}

export interface ColorInterface {
  id: number;
  name_en: string;
  products_count: number;
  media: {
    icon: FileInterface;
  };
}
