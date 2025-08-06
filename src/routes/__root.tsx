/// <reference types="vite/client" />
import {
  createRootRoute,
  HeadContent,
  ScriptOnce,
  Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import * as React from "react";
import { Toaster } from "~/components/ui/sonner";
import { ThemeProvider } from "~/lib/ThemeProvider";
import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [{ title: "TanStack Start Theme" }],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <TanStackRouterDevtools position="bottom-right" />
          <Toaster />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
