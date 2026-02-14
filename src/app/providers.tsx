"use client";

import { ScreenWidthProvider } from "../ContextProviders/ScreenWidthContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return <ScreenWidthProvider>{children}</ScreenWidthProvider>;
}
