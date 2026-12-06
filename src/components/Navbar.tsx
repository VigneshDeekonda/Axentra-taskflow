// Displays the app title and a button for switching the color theme.
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="mb-6 flex items-center justify-between">
      <h1 className="text-2xl font-bold">TaskFlow</h1>
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="rounded border p-2 dark:border-gray-700"
      >
        {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
      </button>
    </header>
  );
}