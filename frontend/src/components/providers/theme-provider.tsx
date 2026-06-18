"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";

export type Theme = "light" | "dark" | "system";
export type ThemeVariant = "default" | "blue" | "green" | "purple" | "orange";

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemeProvider>
  );
}