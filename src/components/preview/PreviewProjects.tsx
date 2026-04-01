import { memo } from "react";
import type { Project } from "@/types/resume";

interface PreviewProjectsProps {
  items: Project[];
}

function PreviewProjectsInner({ items }: PreviewProjectsProps) {
  const filled = items.filter((p) => p.name || p.description);
  if (filled.length === 0) return null;

  return (
    <section className="mb-5">
      <h2 className="mb-3 border-b border-slate-300 pb-1.5 font-serif text-[14px] font-bold uppercase tracking-widest text-slate-800">
        Projects
      </h2>
      <div className="flex flex-col gap-3.5">
        {filled.map((proj) => (
          <div key={proj.id}>
            <div className="flex items-baseline justify-between">
              <span className="text-[12px] font-bold text-slate-900">
                {proj.name}
              </span>
              {proj.link && (
                <span className="shrink-0 text-[11px] text-indigo-600">
                  {proj.link}
                </span>
              )}
            </div>
            {proj.description && (
              <p className="mt-1 text-[11.5px] leading-[1.6] text-slate-700">
                {proj.description}
              </p>
            )}
            {proj.tech.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {proj.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const PreviewProjects = memo(PreviewProjectsInner);
export default PreviewProjects;
