"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/types/resume";
import SectionCard from "@/components/ui/SectionCard";
import InputField from "@/components/ui/InputField";
import TextAreaField from "@/components/ui/TextAreaField";
import TagInput from "@/components/ui/TagInput";
import AddItemButton from "@/components/ui/AddItemButton";

interface ProjectsSectionProps {
  items: Project[];
  onAdd: () => void;
  onUpdate: (id: string, updates: Partial<Omit<Project, "id">>) => void;
  onRemove: (id: string) => void;
}

export default function ProjectsSection({
  items,
  onAdd,
  onUpdate,
  onRemove,
}: ProjectsSectionProps) {
  return (
    <SectionCard title="Projects" icon="🚀" defaultOpen={true}>
      <div className="flex flex-col gap-5">
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="rounded-lg border border-slate-700/40 bg-slate-800/20 p-5"
            >
              <div className="mb-3 flex justify-end">
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="rounded p-1.5 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
                  aria-label="Remove project"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1.5 3.5H12.5M5 1.5H9M5.5 6V10.5M8.5 6V10.5M2.5 3.5L3.5 12C3.5 12.5523 3.94772 13 4.5 13H9.5C10.0523 13 10.5 12.5523 10.5 12L11.5 3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <InputField
                    id={`proj-name-${item.id}`}
                    label="Project Name"
                    value={item.name}
                    onChange={(v) => onUpdate(item.id, { name: v })}
                    placeholder="My Awesome Project"
                  />
                  <InputField
                    id={`proj-link-${item.id}`}
                    label="Link (Optional)"
                    value={item.link ?? ""}
                    onChange={(v) =>
                      onUpdate(item.id, { link: v || undefined })
                    }
                    placeholder="github.com/user/project"
                  />
                </div>
                <TextAreaField
                  id={`proj-desc-${item.id}`}
                  label="Description"
                  value={item.description}
                  onChange={(v) => onUpdate(item.id, { description: v })}
                  placeholder="Describe what this project does..."
                  rows={2}
                />
                <TagInput
                  id={`proj-tech-${item.id}`}
                  label="Technologies"
                  tags={item.tech}
                  onChange={(tags) => onUpdate(item.id, { tech: tags })}
                  placeholder="React, Node.js, PostgreSQL..."
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <AddItemButton label="Add Project" onClick={onAdd} />
      </div>
    </SectionCard>
  );
}
