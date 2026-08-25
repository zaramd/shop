import type { PaginationResponseInterface } from "../../services/interface/Interfaces";

interface PaginationProps {
  currentPage: number;
  paginationDetail?: PaginationResponseInterface;
  onPageChange: (page: number) => void;
}

function getPageNumbers(
  currentPage: number,
  totalPages: number,
): (number | "...")[] {
  const delta = 1; // How many pages to show before/after the current page?
  const range: (number | "...")[] = [];
  const rangeWithDots: (number | "...")[] = [];
  let last: number | undefined;

  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - delta && i <= currentPage + delta)
    ) {
      range.push(i);
    }
  }

  range.forEach((i) => {
    if (last !== undefined) {
      if ((i as number) - last === 2) {
        rangeWithDots.push(last + 1);
      } else if ((i as number) - last > 2) {
        rangeWithDots.push("...");
      }
    }
    rangeWithDots.push(i);
    last = i as number;
  });

  return rangeWithDots;
}

export default function Pagination({
  currentPage,
  paginationDetail,
  onPageChange,
}: PaginationProps) {
  const totalPages = !!paginationDetail?.total
    ? Math.ceil(paginationDetail?.total / paginationDetail.per_page)
    : 0;

  const pages = getPageNumbers(currentPage, totalPages);

  if (totalPages <= 1) return null;

  return (
    <div className="flex w-full items-center justify-center">
      <div className="flex items-center gap-1">
        {/* Previous button*/}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1.5 rounded-sm disabled:opacity-40 hover:bg-gray-95 transition-all"
        >
          Previous
        </button>

        {/* Page numbers*/}
        {pages.map((page, index) =>
          page === "..." ? (
            <span key={`dots-${index}`} className="px-2 text-text-black">
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-9 h-9 rounded-sm transition-all ${
                page === currentPage
                  ? "bg-primary-primary text-white"
                  : "hover:bg-gray-95 text-text-black"
              }`}
            >
              {page}
            </button>
          ),
        )}

        {/* Next button*/}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 rounded-sm disabled:cursor-not-allowed disabled:opacity-40 hover:bg-gray-95 transition-all"
        >
          Next
        </button>
      </div>
    </div>
  );
}
