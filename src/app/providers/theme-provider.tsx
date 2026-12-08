"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"

function getTimeBasedTheme(): "light" | "dark" {
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}

function AutoTimeThemeSync() {
  const { setTheme } = useTheme();

  React.useEffect(() => {
    const syncTheme = () => {
      if (sessionStorage.getItem("theme-manual") === "1") return;
      setTheme(getTimeBasedTheme());
    };
    syncTheme();
    const interval = window.setInterval(syncTheme, 60_000);
    return () => window.clearInterval(interval);
  }, [setTheme]);

  return null;
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={getTimeBasedTheme()}
      enableSystem={false}
      disableTransitionOnChange
      {...props}
    >
      <AutoTimeThemeSync />
      {children}
    </NextThemesProvider>
  );
}