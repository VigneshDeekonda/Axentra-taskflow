// Defines the theme context's allowed values and shared interface.
import { createContext } from "react";

export type Theme = "light" | "dark";

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void; // a function that returns nothing
}

export const ThemeContext = createContext<ThemeContextType | null>(null);