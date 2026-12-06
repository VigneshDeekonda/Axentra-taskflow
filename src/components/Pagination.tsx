// Provides page navigation and a selector for the number of items per page.
import { memo } from "react";

interface Props {
  page: number;
  totalPages: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const control =
  "rounded border bg-white px-3 py-1 disabled:opacity-40 dark:border-gray-700 dark:bg-gray-800";

function Pagination({ page, totalPages, pageSize, onPageChange, onPageSizeChange }: Props) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button className={control} disabled={page === 1} onClick={() => onPageChange(page - 1)}>
        Previous
      </button>
      <span>Page {page} of {totalPages}</span>
      <button className={control} disabled={page === totalPages} onClick={() => onPageChange(page + 1)}>
        Next
      </button>
      <select
        className={control}
        value={pageSize}
        onChange={(e) => onPageSizeChange(Number(e.target.value))}
      >
        {[5, 10, 20].map((size) => (
          <option key={size} value={size}>{size} per page</option>
        ))}
      </select>
    </div>
  );
}

export default memo(Pagination);