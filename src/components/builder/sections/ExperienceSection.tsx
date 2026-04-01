"use client";

import { useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Experience } from "@/types/resume";
import SectionCard from "@/components/ui/SectionCard";
import InputField from "@/components/ui/InputField";
import AddItemButton from "@/components/ui/AddItemButton";

interface ExperienceSectionProps {
  items: Experience[];
  onAdd: () => void;
  onUpdate: (id: string, updates: Partial<Omit<Experience, "id">>) => void;
  onRemove: (id: string) => void;
  onReorder: (items: Experience[]) => void;
}

function SortableExperienceCard({
  item,
  onUpdate,
  onRemove,
}: {
  item: Experience;
  onUpdate: (id: string, updates: Partial<Omit<Experience, "id">>) => void;
  onRemove: (id: string) => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const updateBullet = useCallback(
    (index: number, value: string) => {
      const newBullets = [...item.bullets];
      newBullets[index] = value;
      onUpdate(item.id, { bullets: newBullets });
    },
    [item.id, item.bullets, onUpdate]
  );

  const addBullet = useCallback(() => {
    onUpdate(item.id, { bullets: [...item.bullets, ""] });
  }, [item.id, item.bullets, onUpdate]);

  const removeBullet = useCallback(
    (index: number) => {
      onUpdate(item.id, {
        bullets: item.bullets.filter((_, i) => i !== index),
      });
    },
    [item.id, item.bullets, onUpdate]
  );

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="rounded-lg border border-slate-700/40 bg-slate-800/20 p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          className="cursor-grab touch-none rounded p-1 text-slate-500 transition-colors hover:bg-slate-700/50 hover:text-slate-300 active:cursor-grabbing"
          {...attributes}
          {...listeners}
          aria-label="Drag to reorder"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 3H7M5 8H7M5 13H7M9 3H11M9 8H11M9 13H11"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="rounded p-1.5 text-slate-500 transition-colors hover:bg-red-500/10 hover:text-red-400"
          aria-label="Remove experience"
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
            id={`exp-company-${item.id}`}
            label="Company"
            value={item.company}
            onChange={(v) => onUpdate(item.id, { company: v })}
            placeholder="Acme Inc."
          />
          <InputField
            id={`exp-role-${item.id}`}
            label="Role"
            value={item.role}
            onChange={(v) => onUpdate(item.id, { role: v })}
            placeholder="Software Engineer"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <InputField
            id={`exp-start-${item.id}`}
            label="Start Date"
            value={item.startDate}
            onChange={(v) => onUpdate(item.id, { startDate: v })}
            placeholder="Jan 2022"
          />
          <InputField
            id={`exp-end-${item.id}`}
            label="End Date"
            value={item.current ? "Present" : item.endDate}
            onChange={(v) => onUpdate(item.id, { endDate: v })}
            placeholder="Dec 2023"
          />
        </div>

        <label className="flex cursor-pointer items-center gap-3 py-2">
          <input
            type="checkbox"
            checked={item.current}
            onChange={(e) =>
              onUpdate(item.id, {
                current: e.target.checked,
                endDate: e.target.checked ? "" : item.endDate,
              })
            }
            className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-indigo-500 accent-indigo-500"
          />
          <span className="text-sm text-slate-300">Currently working here</span>
        </label>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Key Achievements
          </span>
          <AnimatePresence initial={false}>
            {item.bullets.map((bullet, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2"
              >
                <span className="text-xl text-indigo-400 pl-1 pr-0.5">•</span>
                <input
                  type="text"
                  value={bullet}
                  onChange={(e) => updateBullet(idx, e.target.value)}
                  placeholder="Describe an achievement..."
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-[16px] text-slate-100 placeholder-slate-500 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  aria-label={`Bullet point ${idx + 1}`}
                />
                {item.bullets.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeBullet(idx)}
                    className="shrink-0 rounded p-1 text-slate-500 transition-colors hover:text-red-400"
                    aria-label={`Remove bullet point ${idx + 1}`}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M2 2L10 10M10 2L2 10"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
          <button
            type="button"
            onClick={addBullet}
            className="self-start rounded px-2 py-1 text-xs font-medium text-indigo-400 transition-colors hover:bg-indigo-500/10"
          >
            + Add bullet
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExperienceSection({
  items,
  onAdd,
  onUpdate,
  onRemove,
  onReorder,
}: ExperienceSectionProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = items.findIndex((i) => i.id === active.id);
      const newIndex = items.findIndex((i) => i.id === over.id);
      const reordered = [...items];
      const [moved] = reordered.splice(oldIndex, 1);
      reordered.splice(newIndex, 0, moved);
      onReorder(reordered);
    }
  };

  return (
    <SectionCard title="Work Experience" icon="💼" defaultOpen={true}>
      <div className="flex flex-col gap-5">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={items.map((i) => i.id)}
            strategy={verticalListSortingStrategy}
          >
            <AnimatePresence initial={false}>
              {items.map((item) => (
                <SortableExperienceCard
                  key={item.id}
                  item={item}
                  onUpdate={onUpdate}
                  onRemove={onRemove}
                />
              ))}
            </AnimatePresence>
          </SortableContext>
        </DndContext>
        <AddItemButton label="Add Experience" onClick={onAdd} />
      </div>
    </SectionCard>
  );
}
