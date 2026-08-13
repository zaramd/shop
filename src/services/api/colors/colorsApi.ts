import { authApi } from "../config"

const prefix = '/colors';

export const GetColorsApi = async () => {
    const data = await authApi.get(`${prefix}`);
    return data.data;
}