import { useMemo, type ReactNode } from "react";
import { useTheme } from "./hooks/useTheme.ts";
import { ThemeContext } from "./theme-context.ts";

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme();
  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
