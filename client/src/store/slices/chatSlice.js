import {
  getAllChats,
  startChat,
  getMessages,
  sendMessage,
} from "@/api/chatAPI";
import { createAsyncThunk, createSlice, current } from "@reduxjs/toolkit";

// ── Thunks ────────────────────────────────────────────────────────────────────

export const getAllChatsThunk = createAsyncThunk(
  "chat/getAllChats",
  async (_, thunkAPI) => {
    try {
      const res = await getAllChats();
      return res.data.chats;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  },
);

export const startChatThunk = createAsyncThunk(
  "chat/startChat",
  async (userId, thunkAPI) => {
    try {
      const res = await startChat(userId);
      const currentUserId = thunkAPI.getState().user.id;
      const otherUser =
        res.data.chat.user_a_id === currentUserId
          ? res.data.chat.user_b
          : res.data.chat.user_a;

      return { chat: res.data.chat, otherUser };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  },
);

export const getMessagesThunk = createAsyncThunk(
  "chat/getMessages",
  async (chatId, thunkAPI) => {
    try {
      const res = await getMessages(chatId);
      return res.data.messages;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  },
);

export const sendMessageThunk = createAsyncThunk(
  "chat/sendMessage",
  async ({ chatId, text }, thunkAPI) => {
    try {
      const res = await sendMessage(chatId, text);
      return res.data.message;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data);
    }
  },
);

// ── Slice ─────────────────────────────────────────────────────────────────────

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    chats: [],
    currentChatId: null,
    currentChatUser: null,
    messages: [],
    isChatsLoading: false,
    isMessagesLoading: false,
    isSending: false,
    error: null,
  },
  reducers: {
    selectChat: (state, action) => {
      // action.payload: { chatId, user }
      if (state.currentChatId === action.payload.chatId) return;
      state.messages = [];
      state.currentChatId = action.payload.chatId;
      state.currentChatUser = action.payload.user;
    },
    clearCurrentChat: (state) => {
      state.currentChatId = null;
      state.currentChatUser = null;
      state.messages = [];
    },
    optimisticMessage: (state, action) => {
      state.messages.push(action.payload);
    },
    addNewMessage: (state, action) => {
      if (state.currentChatId !== action.payload.chat_id) {
        const existing = state.chats.find(
          (chat) => chat.id === action.payload.chat_id,
        );
        if (existing) {
          state.chats = state.chats.filter(
            (chat) => chat.id !== action.payload.chat_id,
          );
          state.chats.unshift(existing);
          console.log(state.chats);
        }
        return;
      }
      state.messages.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    // getAllChats
    builder
      .addCase(getAllChatsThunk.pending, (state) => {
        state.isChatsLoading = true;
        state.error = null;
      })
      .addCase(getAllChatsThunk.fulfilled, (state, action) => {
        state.isChatsLoading = false;
        state.chats = action.payload ?? [];
      })
      .addCase(getAllChatsThunk.rejected, (state, action) => {
        state.isChatsLoading = false;
        state.error = action.payload;
      });

    // startChat — add new chat to the list and make it active
    builder.addCase(startChatThunk.fulfilled, (state, action) => {
      const existing = state.chats.find(
        (c) => c.id === action.payload.chat?.id,
      );
      if (!existing && action.payload.chat) {
        state.chats = [action.payload.chat, ...state.chats];
        1;
      }
      if (action.payload.chat) {
        state.currentChatId = action.payload.chat.id;
        state.currentChatUser = action.payload.otherUser ?? null;
      }
    });

    // getMessages
    builder
      .addCase(getMessagesThunk.pending, (state) => {
        state.isMessagesLoading = true;
        state.error = null;
      })
      .addCase(getMessagesThunk.fulfilled, (state, action) => {
        state.isMessagesLoading = false;
        state.messages = action.payload ?? [];
      })
      .addCase(getMessagesThunk.rejected, (state, action) => {
        state.isMessagesLoading = false;
        state.error = action.payload;
      });

    // sendMessage — optimistically appended by the component; fulfillment replaces it
    builder
      .addCase(sendMessageThunk.pending, (state) => {
        state.isSending = true;
      })
      .addCase(sendMessageThunk.fulfilled, (state, action) => {
        state.isSending = false;
        if (action.payload) {
          // Replace the optimistic message (last item) with the real one
          state.messages[state.messages.length - 1] = action.payload;
        }
        console.log("action.payload", action.payload);
      })
      .addCase(sendMessageThunk.rejected, (state) => {
        state.isSending = false;
        // Remove the optimistic message on failure
        state.messages.pop();
      });
  },
});

export const {
  selectChat,
  clearCurrentChat,
  optimisticMessage,
  addNewMessage,
} = chatSlice.actions;
export default chatSlice.reducer;
