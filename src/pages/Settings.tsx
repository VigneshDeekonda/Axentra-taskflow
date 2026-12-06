// Shows the current theme and allows the user to switch it.
import { useTheme } from "../hooks/useTheme";
import Button from "../components/Button";

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-bold">Settings</h2>
      <p>Current theme: {theme}</p>
      <Button onClick={toggleTheme}>
        Switch to {theme === "light" ? "dark" : "light"} mode
      </Button>
    </div>
  );
}