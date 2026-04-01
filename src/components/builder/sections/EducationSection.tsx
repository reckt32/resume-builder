"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Education } from "@/types/resume";
import SectionCard from "@/components/ui/SectionCard";
import InputField from "@/components/ui/InputField";
import AddItemButton from "@/components/ui/AddItemButton";

interface EducationSectionProps {
  items: Education[];
  onAdd: () => void;
  onUpdate: (id: string, updates: Partial<Omit<Education, "id">>) => void;
  onRemove: (id: string) => void;
}

export default function EducationSection({
  items,
  onAdd,
  onUpdate,
  onRemove,
}: EducationSectionProps) {
  return (
    <SectionCard title="Education" icon="🎓" defaultOpen={true}>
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
                  aria-label="Remove education"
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
                <InputField
                  id={`edu-institution-${item.id}`}
                  label="Institution"
                  value={item.institution}
                  onChange={(v) => onUpdate(item.id, { institution: v })}
                  placeholder="MIT"
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <InputField
                    id={`edu-degree-${item.id}`}
                    label="Degree"
                    value={item.degree}
                    onChange={(v) => onUpdate(item.id, { degree: v })}
                    placeholder="Bachelor of Science"
                  />
                  <InputField
                    id={`edu-field-${item.id}`}
                    label="Field of Study"
                    value={item.field}
                    onChange={(v) => onUpdate(item.id, { field: v })}
                    placeholder="Computer Science"
                  />
                </div>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <InputField
                    id={`edu-start-${item.id}`}
                    label="Start Date"
                    value={item.startDate}
                    onChange={(v) => onUpdate(item.id, { startDate: v })}
                    placeholder="Sep 2019"
                  />
                  <InputField
                    id={`edu-end-${item.id}`}
                    label="End Date"
                    value={item.endDate}
                    onChange={(v) => onUpdate(item.id, { endDate: v })}
                    placeholder="Jun 2023"
                  />
                  <InputField
                    id={`edu-gpa-${item.id}`}
                    label="GPA (Optional)"
                    value={item.gpa ?? ""}
                    onChange={(v) => onUpdate(item.id, { gpa: v || undefined })}
                    placeholder="3.8"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <AddItemButton label="Add Education" onClick={onAdd} />
      </div>
    </SectionCard>
  );
}
