import type {
  BaseResponseDataInterface,
  GetBasePropsInterface,
} from "./Interfaces";

export interface GetGuaranteesPropsInterface extends GetBasePropsInterface {}

export interface ResponseGuaranteeDataInterface extends BaseResponseDataInterface {
  data: GuaranteeInterface[];
}

export interface GuaranteeInterface {
  id: number;
  name: string;
  products_count: number;
}

export interface GuaranteeSummaryInterface {
  id: number;
  name: string;
}

export interface CreateGuaranteeInterface {
  name: string;
}
