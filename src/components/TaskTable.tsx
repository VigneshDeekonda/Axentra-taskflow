// Displays tasks and provides controls to complete, edit, or delete them.
import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import type { Task } from "../types/task";
import { formatDate } from "../utils/formatDate";
import Badge from "./Badge";

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskTable({ tasks, onToggle, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-x-auto rounded-lg border dark:border-gray-700">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100 dark:bg-gray-800">
          <tr>
            <th className="p-3">Done</th>
            <th className="p-3">Title</th>
            <th className="hidden p-3 md:table-cell">Category</th>
            <th className="p-3">Priority</th>
            <th className="hidden p-3 md:table-cell">Due date</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id} className="border-t dark:border-gray-700">
              <td className="p-3">
                <input
                  type="checkbox"
                  aria-label={`Mark ${task.title}`}
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                />
              </td>
              <td className={`p-3 ${task.completed ? "line-through opacity-60" : ""}`}>
                <Link to={`/tasks/${task.id}`} className="hover:text-blue-600">
                  {task.title}
                </Link>
              </td>
              <td className="hidden p-3 md:table-cell">{task.category}</td>
              <td className="p-3">
                <Badge priority={task.priority} />
              </td>
              <td className="hidden p-3 md:table-cell">{formatDate(task.dueDate)}</td>
              <td className="p-3">
                <div className="flex gap-3">
                  <button aria-label="Edit" onClick={() => onEdit(task)}>
                    <Pencil size={16} />
                  </button>
                  <button
                    aria-label="Delete"
                    className="text-red-600"
                    onClick={() => onDelete(task.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}