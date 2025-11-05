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




// import * as React from "react";
// import { useServerInsertedHTML } from "next/server";
// import createEmotionServer from "@emotion/server/create-instance";
// import createEmotionCache from "../lib/createEmotionCache";
// import ClientStyleRegistry from "./ClientStyleRegistry"; // new client file below

// export default function ServerStyleRegistry({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const cache = React.useMemo(() => createEmotionCache(), []);
//   const { extractCriticalToChunks, constructStyleTagsFromChunks } =
//     createEmotionServer(cache);

//   useServerInsertedHTML(() => {
//     const chunks = extractCriticalToChunks("");
//     const styles = constructStyleTagsFromChunks(chunks);
//     return (
//       <div
//         dangerouslySetInnerHTML={{ __html: styles }}
//         data-emotion-css="server"
//       />
//     );
//   });

//   // 👇 hand off to a client component that uses CacheProvider, ThemeProvider, etc.
//   return <ClientStyleRegistry cache={cache}>{children}</ClientStyleRegistry>;
// }
