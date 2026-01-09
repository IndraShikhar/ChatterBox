"use client";

import Sidebar from "@/components/Sidebar";
import { useState } from "react";

function Layout({ children }) {
  const [sidebarState, setSidebarState] = useState(true);

  return (
    <div className="flex h-screen">
      <Sidebar state={sidebarState} setState={setSidebarState} />
      <button onClick={() => setSidebarState((state) => !state)}>
        Toggle Sidebar
      </button>
      {children}
    </div>
  );
}

export default Layout;
