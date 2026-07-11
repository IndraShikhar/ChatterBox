"use client";

import { useRef, useState } from "react";
import { Paperclip, Smile, Send } from "lucide-react";
import { sendMessage } from "@/socket/emit/message.emit";
import { useSelector } from "react-redux";
import useSocket from "@/socket/useSocket";

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);
  const { socket } = useSocket();
  const currentChatId = useSelector((state) => state.chat.currentChatId);

  const handleSend = async () => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    const msg = await onSend(trimmed);
    console.log("msg", msg);
    sendMessage(socket, msg);
    setText("");
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e) => {
    setText(e.target.value);
    // Auto-grow textarea
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 128)}px`;
  };

  const canSend = text.trim().length > 0 && !disabled;

  return (
    <div className="p-4 bg-bg border-t border-border-muted">
      <div className="flex items-end space-x-2">
        <button className="p-3 text-text-muted hover:text-primary transition-colors">
          <Paperclip className="w-5 h-5" />
        </button>

        <div className="flex-1 bg-bg-light border border-border-muted rounded-2xl overflow-hidden shadow-sm flex items-end min-h-[50px]">
          <button className="p-3 text-text-muted hover:text-primary transition-colors flex-shrink-0">
            <Smile className="w-5 h-5" />
          </button>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Type a message… (Enter to send)"
            className="flex-1 max-h-32 bg-transparent border-none py-3 px-2 focus:outline-none text-text resize-none"
            rows={1}
          />
        </div>

        <button
          onClick={handleSend}
          disabled={!canSend}
          className={`p-3 rounded-full flex items-center justify-center transition-all ${
            canSend
              ? "bg-primary text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              : "bg-bg-light text-text-muted border border-border-muted cursor-not-allowed"
          }`}
        >
          <Send className="w-5 h-5 ml-0.5" />
        </button>
      </div>
    </div>
  );
}
