import type {
  FileInterface,
  GetBasePropsInterface,
  BaseResponseDataInterface,
} from "./Interfaces";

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
