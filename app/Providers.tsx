"use client";

import React from "react";
import { Provider } from "react-redux";
import { store } from "../store";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import createEmotionCache from "../lib/createEmotionCache";
import { CacheProvider } from "@emotion/react";


const clientCache = createEmotionCache();
const theme = createTheme();

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CacheProvider value={clientCache}>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </Provider>
    </CacheProvider>
  );
}





// import React from "react";
// import { Provider } from "react-redux";
// import { store } from "../store";

// // Add any other client-only providers here (MUI ThemeProvider, etc.)
// export default function Providers({ children }: { children: React.ReactNode }) {
//   return <Provider store={store}>{children}</Provider>;
// }
