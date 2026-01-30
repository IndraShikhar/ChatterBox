"use client";

import Sidebar from "@/components/Sidebar";
import { Compass, MessageSquareMore, SettingsIcon, User } from "lucide-react";
import { useState } from "react";

function Layout({ children }) {
  const [sidebarState, setSidebarState] = useState(true);
  const options = [
    {
      name: "Chats",
      icon: <MessageSquareMore width={32} height={32} />,
      link: "/chat",
    },
    {
      name: "Explore",
      icon: <Compass width={32} height={32} />,
      link: "/explore",
    },
    {
      name: "Friends",
      icon: <User width={32} height={32} />,
      link: "/friends",
    },
    {
      name: "Settings",
      icon: <SettingsIcon width={32} height={32} />,
      link: "/settings",
    },
  ];

  return (
    <div className="flex h-screen">
      <Sidebar
        state={sidebarState}
        setState={setSidebarState}
        options={options}
      />
      {children}
    </div>
  );
}

export default Layout;
