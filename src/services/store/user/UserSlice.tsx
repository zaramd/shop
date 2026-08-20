import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AdminInterface } from "../../../helper/Interfaces";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface UserState {
  token: string | null;
  authStatus: AuthStatus;
  img: string | null;
  user: AdminInterface | null;
}

const initialState: UserState = {
  token: null,
  authStatus: "loading",
  img: null,
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setLoginData: (state, action: PayloadAction<AdminInterface>) => {
      state.token = action.payload.access_token;
      state.authStatus = "authenticated";
      state.img = action.payload.media?.avatar.file;
      state.user = action.payload;
    },
    logout: (state) => {
      state.token = initialState.token;
      state.authStatus = "unauthenticated";
      state.img = initialState.img;
      state.user = initialState.user;
    },
  },
});

export const { setLoginData, logout } = userSlice.actions;

export default userSlice.reducer;
