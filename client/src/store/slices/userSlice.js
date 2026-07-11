import { addContact, getUser } from "@/api/userAPI";
import { loginUser, registerUser } from "@/api/authAPI";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const loginUserThunk = createAsyncThunk(
  "user/loginUser",
  async (data) => {
    const res = await loginUser(data);
    return res.data.user;
  },
);
export const getUserThunk = createAsyncThunk("user/getUser", async () => {
  const res = await getUser();
  return res.data.user;
});
export const addContactThunk = createAsyncThunk(
  "user/addContact",
  async (userId) => {
    const res = await addContact(userId);
    return res.data.contact;
  },
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    id: "",
    username: "",
    email: "",
    avatar: null,
    displayName: "",
    friends: [],
  },
  reducers: {
    setUser: (state, action) => {
      state.id = action.payload.id;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.avatar = action.payload.avatar;
      state.displayName = action.payload.displayName;
    },
    clearUser: (state) => {
      state.id = "";
      state.username = "";
      state.email = "";
      state.avatar = "";
      state.displayName = "";
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loginUserThunk.fulfilled, (state, action) => {
      state.id = action.payload.id;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.avatar = action.payload.avatar_url;
      state.displayName = action.payload.displayName;
    });
    builder.addCase(getUserThunk.fulfilled, (state, action) => {
      state.id = action.payload.id;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.avatar = action.payload.avatar_url;
      state.displayName = action.payload.displayName;
    });
    builder.addCase(addContactThunk.fulfilled, (state, action) => {
      state.friends.push(action.payload);
    });
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
