// Loads, filters, paginates, and manages tasks on the main dashboard.
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Task } from "../types/task";
import { useFetch } from "../hooks/useFetch";
import { fetchTasks, STORAGE_KEY } from "../services/taskService";
import { filterTasks, paginate, type Filters } from "../utils/taskUtils";
import SearchFilters from "../components/SearchFilters";
import Pagination from "../components/Pagination";
import Button from "../components/Button";
import Modal from "../components/Modal";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";

export default function Dashboard() {
  const { data: tasks, setData, loading, error } = useFetch(fetchTasks);
  const [filters, setFilters] = useState<Filters>({ search: "", status: "all", category: "all" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [editing, setEditing] = useState<Task | null | "new">(null);

  useEffect(() => {
    if (tasks) localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const filtered = useMemo(() => filterTasks(tasks ?? [], filters), [tasks, filters]);
  const categories = useMemo(
    () => [...new Set((tasks ?? []).map((t) => t.category))],
    [tasks]
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visible = paginate(filtered, currentPage, pageSize);

  const changeFilters = (next: Filters) => {
    setFilters(next);
    setPage(1);
  };

  const changePageSize = useCallback((size: number) => {
    setPageSize(size);
    setPage(1);
  }, []);

  const saveTask = (task: Task) => {
    setData((prev) => {
      const list = prev ?? [];
      return list.some((t) => t.id === task.id)
        ? list.map((t) => (t.id === task.id ? task : t))
        : [task, ...list];
    });
    setEditing(null);
  };

  const deleteTask = (id: string) => {
    if (window.confirm("Delete this task?")) {
      setData((prev) => (prev ?? []).filter((t) => t.id !== id));
    }
  };

  const toggleTask = (id: string) => {
    setData((prev) =>
      (prev ?? []).map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="mb-4">
        <Button onClick={() => setEditing("new")}>+ Add Task</Button>
      </div>

      <SearchFilters filters={filters} categories={categories} onChange={changeFilters} />

      {visible.length === 0 ? (
        <p>{tasks?.length ? "No tasks match your filters." : "No tasks yet."}</p>
      ) : (
        <TaskTable
          tasks={visible}
          onToggle={toggleTask}
          onEdit={setEditing}
          onDelete={deleteTask}
        />
      )}

      <Pagination
        page={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={changePageSize}
      />

      {editing && (
        <Modal
          title={editing === "new" ? "Add Task" : "Edit Task"}
          onClose={() => setEditing(null)}
        >
          <TaskForm
            task={editing === "new" ? null : editing}
            onSave={saveTask}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}
    </div>
  );
}