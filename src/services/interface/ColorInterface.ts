import type {
  FileInterface,
  GetBasePropsInterface,
  BaseResponseDataInterface,
} from "./Interfaces";

export interface ColorSummaryInterface {
  id: number;
  name_en: string;
  media: {
    icon: FileInterface;
  };
}
export interface GetColorsPropsInterface extends GetBasePropsInterface {}

export interface ResponseColorDataInterface extends BaseResponseDataInterface {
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
export interface CreateColorInterface {
  name_fa: string;
  name_en: string;
  icon_id: number;
}
