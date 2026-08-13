import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserInterface } from "../../../helper/Interfaces";

interface UserState {
  token: string | null;
  isAuthenticated: boolean;
  img: string | null;
  user: UserInterface | null;
}

const initialState: UserState = {
  token: null,
  isAuthenticated: false,
  img: null,
  user: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setLoginData: (state, action: PayloadAction<UserInterface>) => {
      state.token = action.payload.access_token;
      state.isAuthenticated = !!action.payload.access_token;
      state.img = action.payload.media?.avatar.file;
      state.user = action.payload;
    },
    logout: () => initialState,
  },
});

export const { setLoginData, logout } = userSlice.actions;

export default userSlice.reducer;
