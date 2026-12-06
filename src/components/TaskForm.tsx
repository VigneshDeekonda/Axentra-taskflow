// Collects task details and submits them for creating or updating a task.
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Priority, Task } from "../types/task";
import Button from "./Button";

interface Props {
  task: Task | null; // null means we are adding
  onSave: (task: Task) => void;
  onCancel: () => void;
}

const field = "w-full rounded border bg-white p-2 dark:border-gray-700 dark:bg-gray-900";

export default function TaskForm({ task, onSave, onCancel }: Props) {
  const [form, setForm] = useState({
    title: task?.title ?? "",
    description: task?.description ?? "",
    category: task?.category ?? "Work",
    priority: task?.priority ?? ("Medium" as Priority),
    dueDate: task?.dueDate ?? new Date().toLocaleDateString("en-CA"),
  });
  const [error, setError] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); // stop page reload
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }
    onSave({
      ...form,
      title: form.title.trim(),
      id: task?.id ?? crypto.randomUUID(),
      completed: task?.completed ?? false,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <input ref={titleRef} className={field} placeholder="Title" value={form.title}
          onChange={(e) => { setForm({ ...form, title: e.target.value }); setError(""); }} />
        {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
      </div>

      <textarea className={field} placeholder="Description" value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })} />

      <select className={field} value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}>
        <option>Work</option>
        <option>Personal</option>
        <option>Study</option>
      </select>

      <select className={field} value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input type="date" required className={field} value={form.dueDate}
        onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />

      <div className="flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  );
}