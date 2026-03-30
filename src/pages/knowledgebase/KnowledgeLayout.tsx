import React, { useState, useEffect } from "react";
// REMOVED 'type' keyword from the main imports so they actually run
import { motion, AnimatePresence } from "motion/react";
import type { Variants } from "motion/react";
import { FolderSimplePlus } from "@phosphor-icons/react";

import { Card } from "../../component/Cards";
import Pagination from "../../component/Pagination";
import CreateKnowledgeModal from "./CreateKnowledgeModal";
import { SearchBar } from "../../component/SearchBar";

// Corrected to 'Variants' (plural) and removed the redundant copy inside the component
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 25,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const KnowledgeLayout = () => {
  const [allData, setAllData] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const loadData = () => {
    const data = JSON.parse(localStorage.getItem("knowledge_bases") || "[]");
    setAllData(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredData = allData.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const totalPages = Math.ceil(filteredData.length / rowsPerPage) || 1;
  const startIndex = (currentPage - 1) * rowsPerPage;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + rowsPerPage,
  );

  const handleDelete = (id: number) => {
    const updated = allData.filter((item) => item.id !== id);
    localStorage.setItem("knowledge_bases", JSON.stringify(updated));
    setAllData(updated);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-neutral-50 overflow-hidden font-sans text-neutral-900">
      <header className="py-4 bg-white border-b border-neutral-200 z-10 shadow-sm">
        <SearchBar
          value={searchQuery}
          onChange={(val) => {
            setSearchQuery(val);
            setCurrentPage(1);
          }}
          onOpenModal={() => setIsModalOpen(true)}
        />
      </header>

      <main className="flex-1 overflow-y-auto p-6 hide-scrollbar">
        <AnimatePresence mode="popLayout">
          {filteredData.length > 0 ? (
            <motion.div
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-10"
            >
              <AnimatePresence mode="popLayout">
                {paginatedData.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                  >
                    <Card
                      id={item.id}
                      name={item.name}
                      description={item.description}
                      vectorStore={item.vectorStore}
                      llmModel={item.llmModel}
                      date={item.date}
                      onDelete={handleDelete}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="h-full flex flex-col items-center justify-center"
            >
              <div className="p-10 bg-white border border-neutral-100 rounded-3xl shadow-sm text-center">
                <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-indigo-500">
                  <FolderSimplePlus size={40} weight="duotone" />
                </div>
                <h3 className="text-xl font-bold text-neutral-800">
                  No matching results
                </h3>
                <p className="text-neutral-500 mt-2 max-w-xs">
                  We couldn't find any knowledge bases matching "{searchQuery}"
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setCurrentPage(1);
                  }}
                  className="mt-6 text-sm font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-4 py-2 rounded-lg transition-all"
                >
                  Clear Search
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-neutral-200 z-10 px-2 py-1">
        <Pagination
          className="!border-none"
          totalRows={filteredData.length}
          rowsPerPage={rowsPerPage}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
          onRowsPerPageChange={(r) => {
            setRowsPerPage(r);
            setCurrentPage(1);
          }}
        />
      </footer>

      <CreateKnowledgeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={loadData}
      />
    </div>
  );
};

export default KnowledgeLayout;
