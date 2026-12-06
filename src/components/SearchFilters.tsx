// Renders controls for searching and filtering tasks by status and category.
import type { Filters } from "../utils/taskUtils";

interface Props {
  filters: Filters;
  categories: string[];
  onChange: (filters: Filters) => void;
}

const field = "rounded border bg-white p-2 dark:border-gray-700 dark:bg-gray-800";

export default function SearchFilters({ filters, categories, onChange }: Props) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <input
        className={field}
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />

      <select
        className={field}
        value={filters.status}
        onChange={(e) =>
          onChange({ ...filters, status: e.target.value as Filters["status"] })
        }
      >
        <option value="all">All status</option>
        <option value="completed">Completed</option>
        <option value="pending">Pending</option>
      </select>

      <select
        className={field}
        value={filters.category}
        onChange={(e) => onChange({ ...filters, category: e.target.value })}
      >
        <option value="all">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}