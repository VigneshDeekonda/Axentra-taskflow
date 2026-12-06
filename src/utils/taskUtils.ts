// Defines task filters and helpers for filtering and paginating task lists.
import type { Task } from "../types/task";

export interface Filters {
  search: string;
  status: "all" | "completed" | "pending";
  category: string; // "all" or a category name
}

export function filterTasks(tasks: Task[], filters: Filters): Task[] {
  const text = filters.search.trim().toLowerCase();

  return tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(text);
    const matchesStatus =
      filters.status === "all" ||
      task.completed === (filters.status === "completed");
    const matchesCategory =
      filters.category === "all" || task.category === filters.category;

    return matchesSearch && matchesStatus && matchesCategory;
  });
}

export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}