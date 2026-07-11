"use client";

export default function ChatListItem({
  chat,
  isActive,
  onClick,
  currentUserId,
}) {
  // Derive the other participant for display

  // chat = {
  //   id: "dbe4bb37-f601-432c-b65d-e065d5ef9c40",
  //   user_a_id: "255b2636-809a-4c05-a4e1-555090c5c7c5",
  //   user_b_id: "d479e255-8e0b-44e5-bc72-fd1de0ce1b13",
  //   created_at: "2026-04-13T17:54:55.948Z",
  //   updated_at: "2026-04-13T17:54:55.948Z",
  //   user_a: {
  //     id: "255b2636-809a-4c05-a4e1-555090c5c7c5",
  //     username: "Belle.Stokes78",
  //     displayName: "Darron",
  //     avatar_url: "https://res.cloudinary.com/dasibrudp/image/upload/v1776068132/chatterbox/avatars/dd0tvz3tiuanjtm7rkos.png"
  //   },
  //   user_b: {
  //     id: "d479e255-8e0b-44e5-bc72-fd1de0ce1b13",
  //     username: "Admin-Chatter",
  //     displayName: "Fatima",
  //     avatar_url: "https://res.cloudinary.com/dasibrudp/image/upload/v1776068088/chatterbox/avatars/o5yu1ysgtd9mfgtugvlj.png"
  //   }
  // }

  const other = chat.user_a_id === currentUserId ? chat.user_b : chat.user_a;
  const displayName = other?.displayName || other?.username || "Unknown";
  const initial = displayName.charAt(0).toUpperCase();
  const lastMsg = chat.lastMessage?.text ?? "";
  const time = chat.lastMessage?.createdAt
    ? new Date(chat.lastMessage.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";
  const unread = chat.unreadCount ?? 0;
  const online = other.isOnline ?? false;
  // const unread = 8;
  // const online = true;

  return (
    <div
      onClick={onClick}
      className={`flex items-center p-3 rounded-xl cursor-pointer transition-all ${
        isActive
          ? "bg-primary/10 border border-primary/20"
          : "hover:bg-bg-light border border-transparent"
      }`}
    >
      {/* Avatar */}
      <div className="relative mr-3 flex-shrink-0">
        {other.avatar_url ? (
          <img
            src={other.avatar_url}
            alt={displayName}
            className={`w-12 h-12 rounded-full object-cover ${isActive ? "ring-2 ring-primary" : ""}`}
          />
        ) : (
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${
              isActive ? "bg-primary text-white" : "bg-primary/20 text-primary"
            }`}
          >
            {initial}
          </div>
        )}
        {online && (
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-bg rounded-full" />
        )}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline mb-1">
          <h3 className="font-semibold text-text truncate">{displayName}</h3>
          <span className="text-xs text-text-muted flex-shrink-0 ml-2">
            {time}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <p
            className={`text-sm truncate ${unread > 0 ? "text-text font-medium" : "text-text-muted"}`}
          >
            {lastMsg}
          </p>
          {unread > 0 && (
            <div className="ml-2 bg-primary text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full flex-shrink-0">
              {unread > 9 ? "9+" : unread}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
