// Provides a reusable button with primary, secondary, and danger styles.
import type { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger"; // ? means optional
}

const styles = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "border dark:border-gray-700",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export default function Button({ variant = "primary", ...props }: Props) {
  return <button {...props} className={`rounded px-3 py-1 ${styles[variant]}`} />;
}