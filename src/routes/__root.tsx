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
import { getStoredTheme, ThemeProvider } from "~/lib/ThemeProvider";
import appCss from "~/styles/app.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [{ title: "TanStack Start Theme" }],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  loader: async () => ({ _storedTheme: await getStoredTheme() }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
  const { _storedTheme } = Route.useLoaderData();

  return (
    <html suppressHydrationWarning>
      <head>
        <HeadContent />
        <ScriptOnce
          children={`
          (function() {
            const storedTheme = ${JSON.stringify(_storedTheme)};
            if (storedTheme === 'system') {
              const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
              document.documentElement.className = systemTheme;
            } else {
              document.documentElement.className = storedTheme;
            }
          })();
        `}
        />
      </head>
      <body>
        <ThemeProvider initialTheme={_storedTheme}>
          {children}
          <TanStackRouterDevtools position="bottom-right" />
          <Toaster />
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
