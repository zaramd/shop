import { createSlice } from "@reduxjs/toolkit";
import type { UserInterface } from "../../../helper/Interfaces";

interface UserState {
  token: string | null;
  isAuthenticated: boolean;
  user: UserInterface | null;
}

const initialState: UserState = {
  token: null,
  isAuthenticated: true,
  user: null,
};

const usersSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
});

export default usersSlice.reducer;
