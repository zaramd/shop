import type {
  BaseResponseDataInterface,
  FileInterface,
  GetBasePropsInterface,
} from "./Interfaces";

export interface FeatureSummaryInterface {
  id: number;
  name: string;
  media: {
    icon: FileInterface;
  };
}
export interface GetFeaturesPropsInterface extends GetBasePropsInterface {}
export interface FeatureInterface {
  id: number;
  name: string;
  products_count: number;
  media: {
    icon: FileInterface;
  };
}
export interface ResponseFeatureDataInterface extends BaseResponseDataInterface {
  data: FeatureInterface[];
}
export interface CreateFeatureInterface {
  name: string;
  icon_id: number;
}
