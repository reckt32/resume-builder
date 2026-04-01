"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { SkillGroup } from "@/types/resume";
import SectionCard from "@/components/ui/SectionCard";
import InputField from "@/components/ui/InputField";
import TagInput from "@/components/ui/TagInput";
import AddItemButton from "@/components/ui/AddItemButton";

interface SkillsSectionProps {
  items: SkillGroup[];
  onAdd: () => void;
  onUpdate: (id: string, updates: Partial<Omit<SkillGroup, "id">>) => void;
  onRemove: (id: string) => void;
}

export default function SkillsSection({
  items,
  onAdd,
  onUpdate,
  onRemove,
}: SkillsSectionProps) {
  return (
    <SectionCard title="Skills" icon="🛠" defaultOpen={true}>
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
                  aria-label="Remove skill group"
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
                  id={`skill-category-${item.id}`}
                  label="Category"
                  value={item.category}
                  onChange={(v) => onUpdate(item.id, { category: v })}
                  placeholder="Languages, Tools, Frameworks..."
                />
                <TagInput
                  id={`skill-items-${item.id}`}
                  label="Skills"
                  tags={item.items}
                  onChange={(tags) => onUpdate(item.id, { items: tags })}
                  placeholder="Type a skill and press Enter"
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <AddItemButton label="Add Skill Category" onClick={onAdd} />
      </div>
    </SectionCard>
  );
}
