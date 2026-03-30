import React from "react";
import { PlusIcon, MagnifyingGlass } from "@phosphor-icons/react";

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onOpenModal: () => void;
}

export const SearchBar = ({
  placeholder = "Search knowledge...",
  value,
  onChange,
  onOpenModal,
}: SearchBarProps) => {
  return (
    <div className="w-full flex items-center gap-4 justify-between px-6">
      {/* Title */}
      <div className="text-xl font-bold tracking-tight text-neutral-900 font-sans">
        Knowledge Base
      </div>

      <div className="max-w-md ml-auto flex items-center gap-3 w-full">
        {/* Input Wrapper */}
        <div className="relative w-full">
          <MagnifyingGlass
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
          />
          <input
            type="text"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-neutral-100 border border-transparent rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all placeholder:text-neutral-400"
          />
        </div>

        {/* Action Button */}
        <button
          onClick={onOpenModal}
          className="flex items-center justify-center text-white gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all whitespace-nowrap shadow-sm shadow-indigo-200"
        >
          <PlusIcon size={18} weight="bold" />
          <span className="hidden sm:inline">Create New</span>
        </button>
      </div>
    </div>
  );
};
