import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  state: "idle",
  isSidebarOpen: false,
  isLoading: false,
  isLoggedIn:
    typeof window !== "undefined" && !!window.localStorage.getItem("token"),
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setIsLoggedIn: (state, action) => {
      state.isLoggedIn = action.payload;
    },
  },
});

export const { toggleSidebar, setLoading, setIsLoggedIn } = globalSlice.actions;
export default globalSlice.reducer;
