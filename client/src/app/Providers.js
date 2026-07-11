"use client";
import SocketProvider from "@/socket/SocketProvider";
import StoreWrapper from "@/utils/StoreWrapper";
import ThemeWrapper from "@/utils/ThemeWrapper";
import { useEffect, useState } from "react";

export default function Providers({ children, user }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <ThemeWrapper>
      <StoreWrapper user={user}>
        <SocketProvider>{children}</SocketProvider>
      </StoreWrapper>
    </ThemeWrapper>
  );
}
