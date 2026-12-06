// Provides access to the app theme and throws if used outside its provider.
import { useContext } from "react";
import { ThemeContext } from "../context/themeContextValue";

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}