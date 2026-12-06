// Generates sample tasks used when no saved task list exists.
import type { Task, Priority } from "../types/task";
const categories = ["Work", "Personal", "Study"];
const priorities: Priority[] = ["Low", "Medium", "High"];

export const mockTasks: Task[] = Array.from({ length: 24 }, (_, i) => ({
  id: `task-${i + 1}`,
  title: `Task ${i + 1}`,
  description: `Description for task ${i + 1}`,
  category: categories[i % 3],
  priority: priorities[i % 3],
  dueDate: `2026-12-${String(i + 1).padStart(2, "0")}`,
  completed: i % 4 === 0,
}));