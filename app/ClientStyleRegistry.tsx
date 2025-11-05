"use client";

import * as React from "react";
import { CacheProvider } from "@emotion/react";
import createEmotionCache from "../lib/createEmotionCache";
import Providers from "./Providers";

export default function ClientStyleRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  // Create cache on client side only
  const clientCache = React.useMemo(() => createEmotionCache(), []);
  return (
    <CacheProvider value={clientCache}>
      <Providers>{children}</Providers>
    </CacheProvider>
  );
}
