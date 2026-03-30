import React from "react";
import {
  CaretLeft,
  CaretRight,
  CaretDoubleLeft,
  CaretDoubleRight,
  CaretDown,
} from "@phosphor-icons/react";

interface PaginationProps {
  totalRows: number;
  rowsPerPage: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rows: number) => void;
  className: string;
}

const Pagination: React.FC<PaginationProps> = ({
  totalRows,
  rowsPerPage,
  currentPage,
  totalPages,
  onPageChange,
  onRowsPerPageChange,
  className,
}) => {
  // Helper for small rounded buttons
  const ActionButton = ({
    children,
    disabled,
    onClick,
  }: {
    children: React.ReactNode;
    disabled?: boolean;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
    >
      {children}
    </button>
  );

  return (
    <div
      className={`flex items-center justify-between w-full px-4 py-3 bg-white text-sm text-gray-600 font-medium ${className}`}
    >
      {/* Left: Total Count */}
      <div>
        <span>{totalRows} rows</span>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center gap-8">
        {/* Rows per page selector */}
        <div className="flex items-center gap-2">
          <span className="text-gray-500 font-bold text-[11px] uppercase tracking-wider">
            Rows per page
          </span>
          <div className="relative flex items-center">
            <select
              value={rowsPerPage}
              onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
              className="appearance-none bg-white border border-gray-200 rounded-lg px-3 py-1.5 pr-8 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
            <CaretDown
              size={12}
              className="absolute right-3 pointer-events-none text-gray-400"
              weight="bold"
            />
          </div>
        </div>

        {/* Vertical Separator */}
        <div className="h-6 w-px bg-gray-200" />

        {/* Page counter */}
        <div className="flex items-center gap-4">
          <span className="text-gray-900">
            page <span className="font-bold">{currentPage}</span> of{" "}
            <span className="font-bold">{totalPages}</span>
          </span>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-1.5">
            <ActionButton
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
            >
              <CaretDoubleLeft size={16} />
            </ActionButton>

            <ActionButton
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <CaretLeft size={16} />
            </ActionButton>

            <ActionButton
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <CaretRight size={16} />
            </ActionButton>

            <ActionButton
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage === totalPages}
            >
              <CaretDoubleRight size={16} />
            </ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pagination;
