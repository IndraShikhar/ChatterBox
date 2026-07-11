'use client'

import { Search, Bell, Loader2 } from "lucide-react";
import { useState } from "react";
import ChatListItem from "./ChatListItem";

const TABS = ["All", "Unread", "Groups"];

export default function ChatSidebar({ chats, activeChatId, currentUserId, isLoading, onSelectChat }) {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = chats?.filter(chat => {
    const other = chat.participants?.find(p => p.id !== currentUserId) ?? {};
    const name = (other.displayName || other.username || '').toLowerCase();
    const matchesSearch = name.includes(search.toLowerCase());
    if (!matchesSearch) return false;
    if (activeTab === "Unread") return (chat.unreadCount ?? 0) > 0;
    if (activeTab === "Groups") return true;
    return true;
  });


  return (
    <div className="w-80 lg:w-96 flex-shrink-0 border-r border-border-muted flex flex-col bg-bg">
      {/* Header */}
      <div className="p-4 pt-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-text">Messages</h1>
          <div className="p-2 bg-bg-light rounded-full text-text-muted hover:text-text cursor-pointer transition-colors border border-border-muted">
            <Bell className="w-5 h-5" />
          </div>
        </div>

        <div className="relative mb-6">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="w-full bg-bg-light border border-border-muted text-text placeholder-text-muted rounded-xl py-2.5 pl-10 pr-4 focus:outline-none focus:border-primary transition-colors shadow-sm"
          />
        </div>

        <div className="flex space-x-2 border-b border-border-muted pb-1">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-2 px-3 text-sm font-medium transition-colors relative ${activeTab === tab ? "text-primary" : "text-text-muted hover:text-text"
                }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-primary rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-1">
        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-6 h-6 text-primary animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center px-4">
            <p className="text-text-muted text-sm">No conversations found</p>
          </div>
        ) : (
          filtered.map(chat => (
            <ChatListItem
              key={chat.id}
              chat={chat}
              isActive={chat.id === activeChatId}
              currentUserId={currentUserId}
              onClick={() => onSelectChat(chat)}
            />
          ))
        )}
      </div>
    </div>
  );
}
