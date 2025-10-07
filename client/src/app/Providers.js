"use client";

import StoreWrapper from "@/utils/StoreWrapper";
import ThemeWrapper from "@/utils/ThemeWrapper";

export default function Providers({ children }) {
  return (
    <ThemeWrapper>
      <StoreWrapper>{children}</StoreWrapper>
    </ThemeWrapper>
  );
}
