import * as React from "react";
import type { ReactNode } from "react";
import ServerStyleRegistry from "./ServerStyleRegistry";

export const metadata = { title: "Dynamic Data Table" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ServerStyleRegistry>{children}</ServerStyleRegistry>
      </body>
    </html>
  );
}





// import Providers from "./Providers";

// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body>
//         <Providers>{children}</Providers>
//       </body>
//     </html>
//   );
// }
