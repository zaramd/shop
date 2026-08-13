import axios, { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import { Store } from "../store/index";
import { logout } from "../store/user/UserSlice";
import toast from "react-hot-toast";

interface ErrorResponse {
    error?: string;
    errors?: {
        [key: string]: string[];
    };
    message?: string;
}

let statusCodesErrors: (number | string)[] = [];
let timeout: null | number = null;
const apiUrl = import.meta.env.VITE_API_URL;


const configs = {
    baseURL: apiUrl,
    headers: {
        "X-Requested-With": "XMLHttpRequest",
        "content-Type": "application/json",
    },
    validateStatus: (status: number) => {
        return status >= 200 && status < 400;
    },
    // paramsSerializer: {
    //     serialize: (params) =>
    //         Qs.stringify(params, { arrayFormat: "brackets", encode: false }),
    // },
};
const storageConfigs = {
    baseURL: apiUrl,
    headers: {
        "X-Requested-With": "XMLHttpRequest",
        "Content-Type": "multipart/form-data",
    },
    validateStatus: (status: number) => {
        return status >= 200 && status < 400;
    },
    // paramsSerializer: {
    //     serialize: (params) =>
    //         Qs.stringify(params, { arrayFormat: "brackets", encode: false }),
    // },
};

const handleError = (error: any) => {
    return Promise.reject(error);
};

export const api = axios.create(configs);

export const authApi = axios.create(configs);

export const storageApi = axios.create(storageConfigs);

export const uploadApi = axios.create(configs);

api.interceptors.response.use(
    (response) => {
        showResponse(response);
        return response;
    },
    (error) => {
        showError(error);
        return error;
    }
);

const getAuthToken = () => {
    const state = Store.getState();
    const token = state.user?.token;

    return {
        token: token ? `bearer ${token}` : "",
    };
};

authApi.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const { token } = getAuthToken();
    config.headers.set("Authorization", token);

    return config;
}, handleError);

authApi.interceptors.response.use(
    (response) => {
        showResponse(response);
        return response;
    },
    (error) => {
        showError(error);
        return error;
    }
);

storageApi.interceptors.request.use((config) => {
    const { token } = getAuthToken();
    config.headers.set("Authorization", token);
    config.headers.set("Access-Control-Allow-Headers", "Authorization, content-type");
    config.headers.set("Access-Control-Allow-Origin", "*");

    return config;
}, handleError);

storageApi.interceptors.response.use(
    (response) => {
        showResponse(response);
        return response;
    },
    (error) => {
        showError(error);
        return error;
    }
);

uploadApi.interceptors.request.use((config) => {
    const { token } = getAuthToken();
    config.headers.set("Authorization", token);
    config.headers.set("Content-Type", "multipart/form-data");

    return config;
}, handleError);

uploadApi.interceptors.response.use(
    (response) => {
        showResponse(response);
        return response;
    },
    (error) => {
        if (error.response?.status === 401) {
            Store.dispatch(logout());
        }
        showError(error);
        return error;
    }
);

const showResponse = (response: AxiosResponse) => {
    const messages: string[] = [];

    switch (response?.status) {
        case 401:
            Store.dispatch(logout());
            break;
        case 200:
            if (response.data?.message) {
                messages.push(response?.data?.message);
            }
            break;
        case 201:
            if (response.data?.message) {
                messages.push(response?.data?.message);
            }
            break;
        default:
            messages.push(`Error ${response.status}`);
            break;
    }
    messages.map((message) => toast.success(message));
};

const showError = ({ response }: AxiosError<ErrorResponse>) => {
    const messages = [];
    if (!response) {
        const error: string = "Network Error!";
        if (codeAlreadyExist(error)) return;
        statusCodesErrors.push(error);
        messages.push(error);
    } else {
        switch (response?.status) {
            case 422:
                if (response.data?.error) {
                    messages.push(String(response.data?.error));
                }
                if (response.data?.errors) {
                    const text = Object.values(response.data.errors);
                    // const keys = Object.keys(response.data.errors);
                    text.forEach((t) => {
                        messages.push(String(t));
                    });
                    // store.dispatch("setApiErrors", response.data.errors);

                    // if (
                    //     !keys.includes("email") &&
                    //     !keys.includes("password") &&
                    //     !keys.includes("mobile_number")
                    // ) {
                    //     keys.forEach((k) => {
                    //         document
                    //             .getElementById(k)
                    //             ?.classList.remove("changeColorWhenValid");
                    //         document
                    //             .getElementById(k)
                    //             ?.classList.add("changeColorWhenInvalid");
                    //     });

                    //     text.forEach((t) => {
                    //         messages.push(String(t));
                    //     });
                    // }
                }
                break;
            case 400:
                if (response.data?.error) {
                    messages.push(String(response.data?.error));
                }
                // if (response?.data?.errors) {
                //     let keys = Object.keys(response.data.errors);
                //     keys.forEach((k) => {
                //         document
                //             .getElementById(k)
                //             ?.classList.remove("changeColorWhenValid");
                //         document.getElementById(k)?.classList.add("changeColorWhenInvalid");
                //     });
                // }
                messages.push(response?.data?.message ?? `Error ${response.status}`);
                break;
            case 401:
                Store.dispatch(logout());

                break;
            case 402:
                if (response?.data?.message) {
                    messages.push(response?.data?.message);
                }
                break;
            case 403:
                if (codeAlreadyExist(response?.status)) return;
                messages.push(response?.data?.message ?? "Unauthorized");

                break;
            case 419:
                if (codeAlreadyExist(response?.status)) return;
                messages.push(response?.data?.message ?? `Error ${response.status}`);
                break;
            case 409:
                if (codeAlreadyExist(response?.status)) return;
                messages.push(response?.data?.message ?? `Error ${response.status}`);
                break;
            case 413:
                if (codeAlreadyExist(response?.status)) return;
                messages.push(response?.data?.message ?? "Entity is too big");
                break;
            default:
                break;
        }
        statusCodesErrors.push(response?.status);
    }
    clearStatusCodesErrors();
    messages.map((message) => toast.error(message));
};

const codeAlreadyExist = (code: number | string) => {
    return statusCodesErrors.filter((c) => c == code).length;
};

const clearStatusCodesErrors = () => {
    if (timeout) return;
    timeout = setTimeout(() => {
        statusCodesErrors = [];
        timeout = null;
    }, 10000);
};
