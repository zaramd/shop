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
export interface UserInterface {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  status: string;
  access_token: string;
  media: UserMediaInterface;
  is_super_admin: boolean;
}

export interface ColorInterface {
  id: number;
  name: string;
  media: [];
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
