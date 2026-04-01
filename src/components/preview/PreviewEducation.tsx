import { memo } from "react";
import type { Education } from "@/types/resume";

interface PreviewEducationProps {
  items: Education[];
}

function PreviewEducationInner({ items }: PreviewEducationProps) {
  const filled = items.filter((e) => e.institution || e.degree);
  if (filled.length === 0) return null;

  return (
    <section className="mb-5">
      <h2 className="mb-3 border-b border-slate-300 pb-1.5 font-serif text-[14px] font-bold uppercase tracking-widest text-slate-800">
        Education
      </h2>
      <div className="flex flex-col gap-3">
        {filled.map((edu) => (
          <div key={edu.id}>
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[12px] font-bold text-slate-900">
                  {edu.institution}
                </span>
              </div>
              <span className="shrink-0 text-[11px] text-slate-500">
                {edu.startDate}
                {(edu.startDate || edu.endDate) && " — "}
                {edu.endDate}
              </span>
            </div>
            <div className="mt-0.5 text-[11.5px] text-slate-700">
              {edu.degree}
              {edu.degree && edu.field && " in "}
              {edu.field}
              {edu.gpa && (
                <span className="text-slate-500">{" — GPA: "}{edu.gpa}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const PreviewEducation = memo(PreviewEducationInner);
export default PreviewEducation;
