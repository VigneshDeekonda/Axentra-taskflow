// Defines the task data structure and the supported priority values.
export type Priority = "Low" | "Medium" | "High"; // only these 3 values allowed

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  dueDate: string; // "2026-12-10"
  completed: boolean;
}