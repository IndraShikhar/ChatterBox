'use client'

import { MessageCircle } from "lucide-react";

export default function NoChatSelected() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-bg-light text-center p-8">
      <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <MessageCircle className="w-12 h-12 text-primary opacity-60" />
      </div>
      <h2 className="text-2xl font-bold text-text mb-2">Your Messages</h2>
      <p className="text-text-muted max-w-sm">
        Select a conversation from the sidebar to start chatting, or explore your contacts to begin a new one.
      </p>
    </div>
  );
}
