import React, { useEffect, useState } from "react";
import { X } from "@phosphor-icons/react";
import { FormInput, FormSelect, FormField } from "../../component/FormElement";

interface CreateKnowledgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const CreateKnowledgeModal: React.FC<CreateKnowledgeModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isActive, setIsActive] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    vectorStore: "Qdrant",
    llmModel: "text-embedding-ada-002",
  });

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setTimeout(() => setIsActive(true), 10);
    } else {
      setIsActive(false);
      setTimeout(() => setShouldRender(false), 400);
    }
  }, [isOpen]);

  const handleCreate = () => {
    if (!formData.name.trim()) return;

    const newItem = {
      id: Date.now(),
      ...formData,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }),
    };

    const existing = JSON.parse(
      localStorage.getItem("knowledge_bases") || "[]",
    );
    localStorage.setItem(
      "knowledge_bases",
      JSON.stringify([newItem, ...existing]),
    );

    onSuccess();
    onClose();
    setFormData({
      name: "",
      description: "",
      vectorStore: "Qdrant",
      llmModel: "text-embedding-ada-002",
    });
  };

  if (!shouldRender) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end overflow-hidden">
      <div
        className={`modal-backdrop absolute inset-0 bg-neutral-900/40 backdrop-blur-sm ${isActive ? "active" : ""}`}
        onClick={onClose}
      />

      <div
        className={`modal-panel relative w-full max-w-lg h-full bg-white shadow-2xl flex flex-col ${isActive ? "active" : ""}`}
      >
        <div className="p-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50">
          <div>
            <h2 className="text-xl font-bold text-neutral-900">
              New Knowledge Base
            </h2>
            <p className="text-[12px] text-neutral-500 font-medium">
              Create a new container for your vectorized data.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white hover:shadow-sm border border-transparent hover:border-neutral-200 rounded-full transition-all text-neutral-400 hover:text-neutral-600"
          >
            <X size={20} weight="bold" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <FormInput
            label="Name"
            placeholder="e.g., Company Policies"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            error={!formData.name}
          />

          <FormField label="Description">
            <textarea
              className="w-full border border-neutral-200 rounded-lg p-2.5 text-sm outline-none bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 transition-all resize-none font-medium text-neutral-800"
              placeholder="What kind of information is stored here?"
              rows={3}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </FormField>

          <FormSelect
            label="Vector Store"
            options={["Qdrant", "Pinecone", "Chroma", "Weaviate"]}
            value={formData.vectorStore}
            onChange={(e: any) =>
              setFormData({ ...formData, vectorStore: e.target.value })
            }
          />

          <FormSelect
            label="LLM Embedding Model"
            options={[
              "text-embedding-ada-002",
              "text-embedding-3-small",
              "cohere-embed-english-v3",
            ]}
            value={formData.llmModel}
            onChange={(e: any) =>
              setFormData({ ...formData, llmModel: e.target.value })
            }
          />
        </div>

        <div className="p-6 border-t border-neutral-100 flex justify-end gap-3 bg-neutral-50/50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-bold text-neutral-500 hover:text-neutral-700 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleCreate}
            disabled={!formData.name}
            className="bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all"
          >
            Create Base
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateKnowledgeModal;
