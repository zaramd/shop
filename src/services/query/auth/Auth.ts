import { useMutation } from "@tanstack/react-query";
import { loginApi } from "../../api/auth/AuthApi";
import { Store } from "../../store/index"
import { setLoginData } from "../../store/user/UserSlice";

export const useLogin = () => {
    return useMutation({
        mutationFn: loginApi,
        onSuccess: (data) => {
            Store.dispatch(setLoginData(data.data));
        },
    })
}