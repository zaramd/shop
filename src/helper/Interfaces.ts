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