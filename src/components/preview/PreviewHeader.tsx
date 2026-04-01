import { memo } from "react";
import type { PersonalInfo } from "@/types/resume";

interface PreviewHeaderProps {
  personal: PersonalInfo;
}

function PreviewHeaderInner({ personal }: PreviewHeaderProps) {
  const hasContact =
    personal.email || personal.phone || personal.location;
  const hasLinks = personal.linkedin || personal.website;

  if (!personal.name && !hasContact && !hasLinks && !personal.summary) {
    return null;
  }

  return (
    <header className="mb-6 text-center">
      {personal.name && (
        <h1 className="mb-1.5 font-serif text-[32px] font-bold leading-tight tracking-tight text-slate-900">
          {personal.name}
        </h1>
      )}
      {(hasContact || hasLinks) && (
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11.5px] text-slate-600">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && (
            <>
              <span className="text-slate-300">|</span>
              <span>{personal.phone}</span>
            </>
          )}
          {personal.location && (
            <>
              <span className="text-slate-300">|</span>
              <span>{personal.location}</span>
            </>
          )}
          {personal.linkedin && (
            <>
              <span className="text-slate-300">|</span>
              <span>{personal.linkedin}</span>
            </>
          )}
          {personal.website && (
            <>
              <span className="text-slate-300">|</span>
              <span>{personal.website}</span>
            </>
          )}
        </div>
      )}
      {personal.summary && (
        <p className="mt-4 text-left text-[12px] leading-[1.65] text-slate-700">
          {personal.summary}
        </p>
      )}
    </header>
  );
}

const PreviewHeader = memo(PreviewHeaderInner);
export default PreviewHeader;
