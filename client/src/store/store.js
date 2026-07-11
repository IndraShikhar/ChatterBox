import { configureStore } from "@reduxjs/toolkit";
import globalReducer from "./slices/globalSlice";
import userReducer from "./slices/userSlice";
import chatReducer from "./slices/chatSlice";

export const makeStore = ({ user }) => configureStore({
  reducer: {
    global: globalReducer,
    user: userReducer,
    chat: chatReducer,
  },
  preloadedState: user ? { user } : {},
});
