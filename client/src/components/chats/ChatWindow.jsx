'use client'

import { useEffect, useRef } from "react";
import { Phone, Video, MoreVertical, Loader2, MessageCircle } from "lucide-react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

export default function ChatWindow({ messages, chatUser, currentUserId, isLoading, isSending, onSend }) {
  const bottomRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const displayName = chatUser?.displayName || chatUser?.username || 'Unknown';
  const initial = displayName.charAt(0).toUpperCase();
  const online = chatUser?.isOnline ?? false;

  return (
    <div className="flex-1 flex flex-col bg-bg-light relative">
      {/* Header */}
      <div className="h-20 border-b border-border-muted flex items-center justify-between px-6 bg-bg/50 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center">
          {chatUser?.avatar_url ? (
            <img src={chatUser.avatar_url} alt={displayName} className="w-10 h-10 rounded-full object-cover mr-3" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold mr-3">
              {initial}
            </div>
          )}
          <div>
            <h2 className="font-bold text-text text-lg">{displayName}</h2>
            <p className="text-sm text-text-muted flex items-center">
              <span className={`w-2 h-2 rounded-full mr-2 inline-block ${online ? 'bg-green-500' : 'bg-gray-400'}`} />
              {online ? 'Online' : 'Offline'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4 text-text-muted">
          <button className="p-2 hover:bg-bg rounded-full transition-colors"><Phone className="w-5 h-5" /></button>
          <button className="p-2 hover:bg-bg rounded-full transition-colors"><Video className="w-5 h-5" /></button>
          <div className="w-px h-6 bg-border-muted mx-2" />
          <button className="p-2 hover:bg-bg rounded-full transition-colors"><MoreVertical className="w-5 h-5" /></button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <MessageCircle className="w-16 h-16 text-border-muted mb-4" />
            <p className="text-text-muted font-medium">No messages yet</p>
            <p className="text-text-muted text-sm">Say hello to start the conversation!</p>
          </div>
        ) : (
          <>
            <div className="flex justify-center mb-2">
              <span className="text-xs bg-bg border border-border-muted text-text-muted px-3 py-1 rounded-full shadow-sm">
                Today
              </span>
            </div>
            {messages.map(msg => {
              const isMe = msg.sender_id === currentUserId;
              return (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  isMe={isMe}
                  senderAvatar={!isMe ? chatUser?.avatar_url : null}
                  senderInitial={!isMe ? initial : null}
                />
              );
            })}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <ChatInput onSend={onSend} disabled={isSending} />
    </div>
  );
}
