import { memo } from "react";
import type { SkillGroup } from "@/types/resume";

interface PreviewSkillsProps {
  items: SkillGroup[];
}

function PreviewSkillsInner({ items }: PreviewSkillsProps) {
  const filled = items.filter((s) => s.category || s.items.length > 0);
  if (filled.length === 0) return null;

  return (
    <section className="mb-5">
      <h2 className="mb-3 border-b border-slate-300 pb-1.5 font-serif text-[14px] font-bold uppercase tracking-widest text-slate-800">
        Skills
      </h2>
      <div className="flex flex-col gap-1.5">
        {filled.map((group) => (
          <div key={group.id} className="text-[11.5px] leading-[1.6] text-slate-700">
            {group.category && (
              <span className="font-bold text-slate-800">
                {group.category}:{" "}
              </span>
            )}
            <span>{group.items.join(", ")}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const PreviewSkills = memo(PreviewSkillsInner);
export default PreviewSkills;
