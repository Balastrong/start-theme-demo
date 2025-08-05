import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie } from "@tanstack/react-start/server";
import { createContext, ReactNode, use, useEffect, useState } from "react";

export type UserTheme = "light" | "dark" | "system";
export type AppTheme = Exclude<UserTheme, "system">;

const themeCookie = "ui-theme";
const themes = ["light", "dark", "system"] as const satisfies UserTheme[];

export const getStoredTheme = createServerFn().handler(async () => {
  return (getCookie(themeCookie) || "light") as UserTheme;
});

export const setStoredTheme = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    if (typeof data != "string" || !themes.includes(data as UserTheme)) {
      throw new Error("Invalid theme");
    }
    return data as UserTheme;
  })
  .handler(({ data }) => {
    setCookie(themeCookie, data);
  });

function getSystemTheme(): AppTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function handleThemeChange(theme: UserTheme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  const newTheme = theme === "system" ? getSystemTheme() : theme;
  root.classList.add(newTheme);
}

function setupPreferredListener() {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const handler = () => handleThemeChange("system");
  mediaQuery.addEventListener("change", handler);
  return () => mediaQuery.removeEventListener("change", handler);
}

type ThemeContextProps = {
  userTheme: UserTheme;
  appTheme: AppTheme;
  setTheme: (theme: UserTheme) => void;
};
const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

type ThemeProviderProps = {
  children: ReactNode;
  initialTheme?: UserTheme;
};
export function ThemeProvider({
  children,
  initialTheme = "system",
}: ThemeProviderProps) {
  const [userTheme, setUserTheme] = useState<UserTheme>(initialTheme);

  useEffect(() => {
    handleThemeChange(userTheme);

    if (userTheme === "system") {
      return setupPreferredListener();
    }
  }, [userTheme]);

  const appTheme = userTheme === "system" ? getSystemTheme() : userTheme;

  const setTheme = (newUserTheme: UserTheme) => {
    setUserTheme(newUserTheme);
    setStoredTheme({ data: newUserTheme });
  };

  return (
    <ThemeContext value={{ userTheme, appTheme, setTheme }}>
      {children}
    </ThemeContext>
  );
}

export const useTheme = () => {
  const context = use(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
