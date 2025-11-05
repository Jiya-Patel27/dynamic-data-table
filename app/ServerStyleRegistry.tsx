import * as React from "react";
import ClientStyleRegistry from "./ClientStyleRegistry";

// Pure server wrapper — does NOT create or pass cache objects.
export default function ServerStyleRegistry({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ClientStyleRegistry>{children}</ClientStyleRegistry>;
}