import { memo } from "react";
import type { Experience } from "@/types/resume";

interface PreviewExperienceProps {
  items: Experience[];
}

function PreviewExperienceInner({ items }: PreviewExperienceProps) {
  const filled = items.filter((e) => e.company || e.role);
  if (filled.length === 0) return null;

  return (
    <section className="mb-5">
      <h2 className="mb-3 border-b border-slate-300 pb-1.5 font-serif text-[14px] font-bold uppercase tracking-widest text-slate-800">
        Experience
      </h2>
      <div className="flex flex-col gap-4">
        {filled.map((exp) => (
          <div key={exp.id}>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[12px] font-bold text-slate-900">
                  {exp.role}
                </span>
                {exp.role && exp.company && (
                  <span className="text-[12px] text-slate-600">{" — "}</span>
                )}
                <span className="text-[12px] italic text-slate-600">
                  {exp.company}
                </span>
              </div>
              <span className="shrink-0 text-[11px] text-slate-500">
                {exp.startDate}
                {(exp.startDate || exp.endDate || exp.current) && " — "}
                {exp.current ? "Present" : exp.endDate}
              </span>
            </div>
            {exp.bullets.filter((b) => b.trim()).length > 0 && (
              <ul className="mt-1.5 list-disc list-inside ml-2 space-y-1 marker:text-slate-600">
                {exp.bullets
                  .filter((b) => b.trim())
                  .map((bullet, idx) => (
                    <li
                      key={idx}
                      className="text-[11.5px] leading-[1.6] text-slate-700 pl-1"
                    >
                      {bullet}
                    </li>
                  ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const PreviewExperience = memo(PreviewExperienceInner);
export default PreviewExperience;
