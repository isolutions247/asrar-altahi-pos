import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import { ServerSyncProvider } from "./lib/serverSync";
import { I18nProvider } from "./lib/i18n";
import { SplashScreen, shouldShowSplash } from "./SplashScreen";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 30_000,
    },
  },
});

function Root() {
  const [splashVisible, setSplashVisible] = useState(shouldShowSplash);

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <ServerSyncProvider>
          <App />
        </ServerSyncProvider>
      </I18nProvider>
      {splashVisible && <SplashScreen onDone={() => setSplashVisible(false)} />}
    </QueryClientProvider>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
);
