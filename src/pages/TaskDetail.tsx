// Finds and displays task details for the ID in the current URL.
import { Link, useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { fetchTasks } from "../services/taskService";
import { formatDate } from "../utils/formatDate";
import Badge from "../components/Badge";

export default function TaskDetail() {
  const { id } = useParams(); // reads the id from the URL
  const { data: tasks, loading, error } = useFetch(fetchTasks);

  if (loading) return <p>Loading task...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const task = tasks?.find((t) => t.id === id);

  return (
    <div className="space-y-3">
      <Link to="/" className="text-blue-600">← Back</Link>

      {!task ? (
        <p>Task not found.</p>
      ) : (
        <div className="space-y-3 rounded border p-5 dark:border-gray-700">
          <h2 className="text-xl font-bold">{task.title}</h2>
          <p>{task.description || "No description"}</p>
          <Badge priority={task.priority} />
          <p>Category: {task.category}</p>
          <p>Due: {formatDate(task.dueDate)}</p>
          <p>Status: {task.completed ? "Completed" : "Pending"}</p>
        </div>
      )}
    </div>
  );
}