import { DotsThreeIcon, Trash } from "@phosphor-icons/react";
import React, { useState, useRef, useEffect } from "react";

interface CardProps {
  id: number; // Needed to identify which one to delete
  name: string;
  vectorStore: string;
  date: string;
  description?: string;
  llmModel: string;
  onDelete: (id: number) => void;
}

export const Card: React.FC<CardProps> = ({
  id,
  name,
  vectorStore,
  description,
  llmModel,
  date,
  onDelete,
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="group p-3 bg-white border border-gray-100 rounded-lg hover:border-indigo-200 hover:shadow-md transition-all relative flex flex-col justify-between h-full cursor-pointer">
      <div className="flex justify-between items-start border-b border-neutral-100 pb-2">
        <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-0.5 rounded">
          {vectorStore}
        </span>

        <div className="relative" ref={menuRef}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-1 hover:bg-neutral-100 rounded transition-colors"
          >
            <DotsThreeIcon size={24} className="rotate-90 text-neutral-500" />
          </button>

          {/* Delete Dropdown */}
          {showMenu && (
            <div className="absolute right-0 mt-1 w-32 bg-white border border-neutral-200 shadow-xl rounded-md z-30 py-1 animate-in fade-in zoom-in duration-150">
              <button
                onClick={() => {
                  onDelete(id);
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 transition-colors"
              >
                <Trash size={14} weight="fill" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="py-3">
        <h3 className="text-neutral-900 font-semibold text-sm leading-tight line-clamp-2">
          {name}
        </h3>
      </div>

      {description && (
        <p className="text-neutral-700 text-xs line-clamp-4">{description}</p>
      )}

      <div className="pt-2 border-t border-neutral-100">
        <p className="text-[11px] text-neutral-400">
          Created: <span className="text-neutral-700 font-medium">{date}</span>
        </p>
      </div>
    </div>
  );
};
