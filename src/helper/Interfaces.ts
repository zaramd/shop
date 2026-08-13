export interface navListInterface {
    name: string;
    to: string;
    icon: React.ReactNode;
    hasChildren: boolean;
    children: navListchildrenInterface[] | null
}
export interface navListchildrenInterface {
    to: string;
    name: string;
}

export interface MediaInterface {
    id: number;
    file: string;
}
export interface UserInterface {
    id: number;
    first_name: string;
    last_name: string;
    full_name: string;
    status: string;
    access_token: string;
    media: MediaInterface[];
    is_super_admin: boolean;
}




