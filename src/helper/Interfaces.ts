export interface navListInterface {
  name: string;
  to: string;
  icon: React.ReactNode;
  hasChildren: boolean;
  children: navListchildrenInterface[] | null;
}

export interface navListchildrenInterface {
  to: string;
  name: string;
}

export interface UserMediaInterface {
  avatar: FileInterface;
}

export interface AdminInterface {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  status: string;
  access_token: string;
  media: UserMediaInterface;
  is_super_admin: boolean;
}

export interface FileInterface {
  id: number;
  name: string;
  file: string;
  path: string;
  extension: string;
  size: string;
  size_prettified: string;
}

export interface FolderListsPropsInterface {
  path: string;
}

export interface GetColorsPropsInterface {
  page: number;
  search?: string;
  per_page?: number;
}

export interface GetAttributedPropsInterface {
  page: number;
  search?: string;
  per_page?: number;
  category_ids?:number[]
}

export interface ResponseColorDataInterface {
  meta: PaginationResponseInterface;
  data: ColorInterface[];
}

export interface ResponseAtributesDataInterface {
  meta: PaginationResponseInterface;
  data: AttributeInterface[];
}

export interface PaginationResponseInterface {
  current_page: number;
  per_page: number;
  total: number;
  from: number;
  last_page: number;
}

export interface ColorInterface {
  id: number;
  name_en: string;
  products_count: number;
  media: {
    icon: FileInterface;
  };
}

export interface StatisticsInterface {
  this_month_visits: number;
  today_orders: number;
  today_visits: number;
  total_blogs: number;
  total_orders: number;
  total_products: number;
  total_users: number;
  total_visits: number;
}

export interface ChartDataInterface {
  total_pay: number;
  total_profit: number;
  total_loss: number;
  date: string;
}

export interface CommentInterface {
  id: number;
  title: string;
  title_prettified: string;
  body: string;
  body_prettified: string;
  approvable: boolean;
  rejectable: boolean;
  created_at: string;
  like: number;
  dislike: number;
  is_buyer: boolean;
  offer: string;
  offer_info: {
    name: string;
    color: string;
    image: string;
  };
  rate: number;
  related: {
    id: number;
    bread_crumb: string;
    image: string;
    name: string;
    type: string;
  };
  status: string;
  status_info: {
    color: string;
    name: string;
  };
  strengths: string[] | [];
  weaknesses: string[] | [];
  user: UserInterface;
}

export interface UserInterface {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  mobile_number: string;
  born_at: string;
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
  categories: {
    id: number;
    name: string;
  }[];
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

type CategoryLevel = 1 | 2 | 3;
export interface CategoryInterface {
  id: number;
  name: string;
  level: CategoryLevel;
  children: CategoryInterface[];
}
export interface DataCategoriesInterface {
  data: CategoryInterface[] | [];
}
