// Loads tasks from browser storage or supplies sample tasks on first use.
import type { Task } from "../types/task";
import { mockTasks } from "../data/mockTasks";

export const STORAGE_KEY = "tasks";

export function fetchTasks(): Promise<Task[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        resolve(saved ? (JSON.parse(saved) as Task[]) : mockTasks);
      } catch {
        reject(new Error("Could not load tasks"));
      }
    }, 800);
  });
}