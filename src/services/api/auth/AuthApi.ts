import { authApi } from "../config";

const prefix = "/auth"


interface LoginData {
    mobile_number: number;
    password: string;
}
export const loginApi = async (data: LoginData) => {
    const response = await authApi.post(`${prefix}/login`, data);

    return response.data;
};