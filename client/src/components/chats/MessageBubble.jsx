"use client";

import { CheckCheck } from "lucide-react";

export default function MessageBubble({
  message,
  isMe,
  senderAvatar,
  senderInitial,
}) {
  const time = message.sent_at
    ? new Date(message.sent_at).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : (message.time ?? "");

  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
      {/* Other user avatar */}
      {!isMe && (
        <div className="mr-2 self-end mb-1 flex-shrink-0">
          {senderAvatar ? (
            <img
              src={senderAvatar}
              alt=""
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
              {senderInitial}
            </div>
          )}
        </div>
      )}

      <div
        className={`max-w-[70%] group flex flex-col ${isMe ? "items-end" : "items-start"}`}
      >
        <div
          className={`p-4 rounded-2xl shadow-sm ${
            isMe
              ? "bg-primary text-white rounded-br-sm"
              : "bg-bg border border-border-muted text-text rounded-bl-sm"
          }`}
        >
          {message.text_content}
        </div>
        <div className="flex items-center mt-1 text-xs text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
          {time}
          {isMe && <CheckCheck className="w-3 h-3 ml-1 text-primary" />}
        </div>
      </div>
    </div>
  );
}
