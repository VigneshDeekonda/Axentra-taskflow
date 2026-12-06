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
  const currentPage = Math.min(page, totalPages);   /// need explanation
  const visible = paginate(filtered, currentPage, pageSize); ///need explanations
  // If we don't reset the page, the user might see an empty result because page 5 doesn't exist anymore.
  const changeFilters = (next: Filters) => {
    setFilters(next);
    setPage(1);
  };
  // This function changes how many tasks appear on one page.
  const changePageSize = useCallback((size: number) => {
    setPageSize(size);
    setPage(1);
  }, []);


  const saveTask = (task: Task) => {
    setData((prev) => { // previous liya pehle because muje previous data ke base pe new data add karna padhega
      const list = prev ?? []; //If the previous list is missing, use an empty array.
      return list.some((t) => t.id === task.id) //.some() checks whether at least one element satisfies a condition.
        ? list.map((t) => (t.id === task.id ? task : t)) //This checks every task. If IDs match, replace the old task with the updated task. Otherwise, keep the existing task.
        : [task, ...list]; //If task doesn't exist, add it
    });
    setEditing(null);
  };

  const deleteTask = (id: string) => {
    if (window.confirm("Delete this task?")) {
      setData((prev) => (prev ?? []).filter((t) => t.id !== id)); //.filter() creates a new array containing only tasks that satisfy the condition.Keep every task whose ID is NOT equal to the ID being deleted.
    }
  };

  const toggleTask = (id: string) => {
    setData((prev) =>
      (prev ?? []).map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)) //We check whether the current task's ID matches the selected ID.
      // : t means If the task ID doesn't match, return the original task.
    );
  };

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div>
      <div className="mb-4">
        <Button onClick={() => setEditing("new")}>+ Add New Task</Button>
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