"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllChatsThunk,
  getMessagesThunk,
  sendMessageThunk,
  selectChat,
  optimisticMessage,
} from "@/store/slices/chatSlice";

import ChatSidebar from "@/components/chats/ChatSidebar";
import ChatWindow from "@/components/chats/ChatWindow";
import ChatInfoPanel from "@/components/chats/ChatInfoPanel";
import NoChatSelected from "@/components/chats/NoChatSelected";

export default function ChatPage() {
  const dispatch = useDispatch();

  // ── Selectors ──────────────────────────────────────────────────────────────
  const currentUserId = useSelector((state) => state.user.id);
  const chats = useSelector((state) => state.chat.chats);
  const currentChatId = useSelector((state) => state.chat.currentChatId);
  const currentChatUser = useSelector((state) => state.chat.currentChatUser);
  const messages = useSelector((state) => state.chat.messages);
  const isChatsLoading = useSelector((state) => state.chat.isChatsLoading);
  const isMessagesLoading = useSelector(
    (state) => state.chat.isMessagesLoading,
  );
  const isSending = useSelector((state) => state.chat.isSending);

  console.log("Current Chat User:", currentChatUser);

  // ── Load all chats on mount ────────────────────────────────────────────────
  useEffect(() => {
    dispatch(getAllChatsThunk());
  }, [dispatch]);

  // ── Load messages when a chat is selected ─────────────────────────────────
  useEffect(() => {
    if (currentChatId) {
      dispatch(getMessagesThunk(currentChatId));
    }
  }, [currentChatId, dispatch]);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleSelectChat = (chat) => {
    const otherUser =
      chat.user_a_id === currentUserId ? chat.user_b : chat.user_a;
    dispatch(selectChat({ chatId: chat.id, user: otherUser }));
  };

  const handleSend = async (text) => {
    if (!currentChatId) return;

    // Optimistic message
    const optimistic = {
      id: `optimistic-${Date.now()}`,
      sender_id: currentUserId,
      text_content: text,
      sent_at: new Date().toISOString(),
    };

    dispatch(optimisticMessage(optimistic));

    const ans = await dispatch(
      sendMessageThunk({ chatId: currentChatId, text }),
    );

    console.log("ans", ans.payload);
    return ans.payload;
  };

  return (
    <div className="w-full h-screen bg-bg flex overflow-hidden">
      {/* Left: chat list */}
      <ChatSidebar
        chats={chats}
        activeChatId={currentChatId}
        currentUserId={currentUserId}
        isLoading={isChatsLoading}
        onSelectChat={handleSelectChat}
      />

      {/* Centre: messages or empty state */}
      {currentChatId ? (
        <ChatWindow
          messages={messages}
          chatUser={currentChatUser}
          currentUserId={currentUserId}
          isLoading={isMessagesLoading}
          isSending={isSending}
          onSend={handleSend}
        />
      ) : (
        <NoChatSelected />
      )}

      {/* Right: contact info */}
      <ChatInfoPanel user={currentChatUser} />
    </div>
  );
}
