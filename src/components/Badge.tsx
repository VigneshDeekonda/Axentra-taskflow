// Displays a task priority with a color that matches its level.
import type { Priority } from "../types/task";

const colors: Record<Priority, string> = {
  Low: "bg-green-100 text-green-800",
  Medium: "bg-yellow-100 text-yellow-800",
  High: "bg-red-100 text-red-800",
};

export default function Badge({ priority }: { priority: Priority }) {
  return <span className={`rounded-full px-2 py-1 text-xs ${colors[priority]}`}>{priority}</span>;
}