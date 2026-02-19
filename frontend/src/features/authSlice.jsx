import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loggedInUser: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.loggedInUser = action.payload;
    },
    // logout: (state, action) => {
    //   state.loggedInUser = null;
    // },
  },
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
