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

export interface ResponseColorDataInterface {
  meta: PaginationResponseInterface;
  data: ColorInterface[];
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
