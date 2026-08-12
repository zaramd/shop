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
export interface InputPropsInterface {
    type: InputType;
    placeHolder: string;
}

type InputType = "text" | "number" | "password" | "email";


export interface UserInterface {
    id: number;
}


